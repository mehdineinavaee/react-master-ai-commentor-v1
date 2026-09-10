import { useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import { useSnackbarContext } from "../context/SnackbarContext";
import AuthContext from "../context/AuthContext";
import { useContext } from "react";

const useAxios = () => {
  const {
    baseURL,
    accessToken,
    refreshToken,
    setAccessToken,
    setRefreshToken,
    logout,
  } = useContext(AuthContext);

  const { handleOpenSnackbar } = useSnackbarContext();
  const navigate = useNavigate();

  // --------------------------------------------------
  // Refs
  // --------------------------------------------------

  const accessTokenRef = useRef(accessToken);
  const refreshTokenRef = useRef(refreshToken);

  const setAccessTokenRef = useRef(setAccessToken);
  const setRefreshTokenRef = useRef(setRefreshToken);

  const logoutRef = useRef(logout);
  const navigateRef = useRef(navigate);
  const snackbarRef = useRef(handleOpenSnackbar);

  const isRefreshingRef = useRef(false);
  const failedQueueRef = useRef([]);

  // --------------------------------------------------
  // Keep refs synchronized
  // --------------------------------------------------

  accessTokenRef.current = accessToken;
  refreshTokenRef.current = refreshToken;

  setAccessTokenRef.current = setAccessToken;
  setRefreshTokenRef.current = setRefreshToken;

  logoutRef.current = logout;
  navigateRef.current = navigate;
  snackbarRef.current = handleOpenSnackbar;

  // --------------------------------------------------
  // Axios instance
  // --------------------------------------------------

  const axiosInstanceRef = useRef(null);

  if (!axiosInstanceRef.current) {
    const instance = axios.create({
      baseURL,
      headers: {
        Accept: "application/json",
      },
    });

    // ------------------------------------------------
    // Process failed requests after refresh
    // ------------------------------------------------

    const processQueue = (error, token = null) => {
      failedQueueRef.current.forEach(({ resolve, reject }) => {
        if (error) {
          reject(error);
        } else {
          resolve(token);
        }
      });

      failedQueueRef.current = [];
    };

    // ------------------------------------------------
    // Request Interceptor
    //
    // IMPORTANT:
    // This is installed synchronously when the instance
    // is created, not inside useEffect.
    // ------------------------------------------------

    instance.interceptors.request.use(
      (config) => {
        const token = accessTokenRef.current;

        if (token) {
          config.headers = config.headers || {};
          config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
      },
      (error) => Promise.reject(error),
    );

    // ------------------------------------------------
    // Response Interceptor
    // ------------------------------------------------

    instance.interceptors.response.use(
      (response) => response,

      async (error) => {
        const originalRequest = error?.config;
        const status = error?.response?.status;

        // --------------------------------------------
        // No response from server
        // --------------------------------------------

        if (!error.response) {
          return Promise.reject(error);
        }

        // --------------------------------------------
        // Only handle 401
        // --------------------------------------------

        if (status !== 401) {
          return Promise.reject(error);
        }

        // --------------------------------------------
        // Prevent infinite refresh loop
        // --------------------------------------------

        if (originalRequest?._retry) {
          return Promise.reject(error);
        }

        // --------------------------------------------
        // Refresh token unavailable
        // --------------------------------------------

        const currentRefreshToken = refreshTokenRef.current;

        if (!currentRefreshToken) {
          try {
            await logoutRef.current();
          } catch (logoutError) {
            console.error("Logout after 401 failed:", logoutError);
          }

          return Promise.reject(error);
        }

        // --------------------------------------------
        // If refresh is already in progress
        // wait for it
        // --------------------------------------------

        if (isRefreshingRef.current) {
          return new Promise((resolve, reject) => {
            failedQueueRef.current.push({
              resolve,
              reject,
            });
          })
            .then((newToken) => {
              originalRequest._retry = true;

              originalRequest.headers = originalRequest.headers || {};

              originalRequest.headers.Authorization = `Bearer ${newToken}`;

              return instance(originalRequest);
            })
            .catch((queueError) => {
              return Promise.reject(queueError);
            });
        }

        // --------------------------------------------
        // Start refresh
        // --------------------------------------------

        originalRequest._retry = true;
        isRefreshingRef.current = true;

        try {
          const response = await axios.post(
            `${baseURL}/refresh`,
            {
              refresh_token: currentRefreshToken,
            },
            {
              headers: {
                Accept: "application/json",
              },
            },
          );

          const data = response?.data;

          const newAccessToken =
            data?.access_token ?? data?.data?.access_token ?? null;

          const newRefreshToken =
            data?.refresh_token ??
            data?.data?.refresh_token ??
            currentRefreshToken;

          // ------------------------------------------
          // Refresh failed logically
          // ------------------------------------------

          if (!newAccessToken) {
            throw new Error(
              "Refresh token response did not contain an access token.",
            );
          }

          // ------------------------------------------
          // Update refs FIRST
          //
          // This is important because requests can
          // start immediately after refresh.
          // ------------------------------------------

          accessTokenRef.current = newAccessToken;
          refreshTokenRef.current = newRefreshToken;

          // ------------------------------------------
          // Update AuthContext
          // ------------------------------------------

          setAccessTokenRef.current(newAccessToken);

          if (newRefreshToken) {
            setRefreshTokenRef.current(newRefreshToken);
          }

          // ------------------------------------------
          // Resolve queued requests
          // ------------------------------------------

          processQueue(null, newAccessToken);

          // ------------------------------------------
          // Retry original request
          // ------------------------------------------

          originalRequest.headers = originalRequest.headers || {};

          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

          return instance(originalRequest);
        } catch (refreshError) {
          // ------------------------------------------
          // Reject queued requests
          // ------------------------------------------

          processQueue(refreshError, null);

          // ------------------------------------------
          // Clear authentication
          // ------------------------------------------

          try {
            await logoutRef.current();
          } catch (logoutError) {
            console.error("Logout after refresh failure failed:", logoutError);
          }

          return Promise.reject(refreshError);
        } finally {
          isRefreshingRef.current = false;
        }
      },
    );

    // ----------------------------------------------
    // Save instance
    // ----------------------------------------------

    axiosInstanceRef.current = instance;
  }

  return axiosInstanceRef.current;
};

export default useAxios;
