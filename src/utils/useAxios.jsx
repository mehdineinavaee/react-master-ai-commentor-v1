import { useContext, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import AuthContext from "../context/AuthContext";
import { useSnackbarContext } from "../context/SnackbarContext";
import { errorConfig } from "../errors/errorConfig";

const useAxios = () => {
  const navigate = useNavigate();
  const {
    baseURL,
    accessTokenKey,
    accessToken,
    setAccessToken,
    refreshTokenKey,
    refreshToken,
    setRefreshToken,
    logout,
  } = useContext(AuthContext);
  const { handleOpenSnackbar } = useSnackbarContext();

  const axiosInstance = axios.create({
    baseURL,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: "application/json",
      // "Content-Type": "application/json",
      "My-Selected-Language": "fa",
    },
  });

  const isRefreshing = useRef(false);
  const failedQueue = useRef([]);

  const processQueue = (error, token = null) => {
    failedQueue.current.forEach((prom) => {
      if (error) {
        prom.reject(error);
      } else {
        prom.resolve(token);
      }
    });

    failedQueue.current = [];
  };

  axios.defaults.headers.common["My-Selected-Language"] = "fa";

  axiosInstance.interceptors.request.use(
    async (config) => {
      if (accessToken) {
        const { exp } = jwtDecode(accessToken);
        const isExpired = exp * 1000 < Date.now();

        if (isExpired) {
          if (isRefreshing.current) {
            return new Promise((resolve, reject) => {
              failedQueue.current.push({
                resolve: (token) => {
                  config.headers.Authorization = `Bearer ${token}`;
                  resolve(config);
                },
                reject: (err) => reject(err),
              });
            });
          }

          isRefreshing.current = true;

          try {
            const response = await axios.post(
              `${baseURL}/access-token/refresh`,
              {},
              {
                headers: { Authorization: `Bearer ${refreshToken}` },
              },
            );

            const newAccessToken = response.data.access_token;
            const newRefreshToken = response.data.refresh_token;

            setAccessToken(newAccessToken);
            setRefreshToken(newRefreshToken);
            localStorage.setItem(accessTokenKey, newAccessToken);
            localStorage.setItem(refreshTokenKey, newRefreshToken);

            processQueue(null, newAccessToken);

            config.headers.Authorization = `Bearer ${newAccessToken}`;
            config.headers["My-Selected-Language"] = "fa";
          } catch (e) {
            processQueue(e, null);
            logout();
            throw e;
          } finally {
            isRefreshing.current = false;
          }
        } else {
          config.headers.Authorization = `Bearer ${accessToken}`;
          config.headers["My-Selected-Language"] = "fa";
        }
      }

      return config;
    },
    (error) => Promise.reject(error),
  );

  axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
      const status = error.response?.status;

      // خطاهایی که صفحه اختصاصی دارند
      if (status && errorConfig[status]) {
        navigate(`/errors/${status}`);
        return Promise.reject(error);
      }

      // سایر خطاها
      handleOpenSnackbar({
        severity: "error",
        message: error.response?.data?.message || error.message,
      });

      return Promise.reject(error);
    },
  );

  return axiosInstance;
};

export default useAxios;
