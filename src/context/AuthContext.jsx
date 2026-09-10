import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useSnackbarContext } from "./SnackbarContext";

const baseURL = "/api/v1";

const accessTokenKey = "access_token";
const refreshTokenKey = "refresh_token";

const AuthContext = createContext(null);
AuthContext.displayName = "AuthContext";

export default AuthContext;

export const AuthContextProvider = ({ children }) => {
  const navigate = useNavigate();

  const { handleOpenSnackbar } = useSnackbarContext();

  // ==================================================
  // State
  // ==================================================
  const isAuthInitializedRef = useRef(false);
  const meRequestRef = useRef(null);

  const [authLoading, setAuthLoading] = useState(true);

  const [isSendingCode, setIsSendingCode] = useState(false);

  const [accessToken, setAccessToken] = useState(() =>
    localStorage.getItem(accessTokenKey),
  );

  const [refreshToken, setRefreshToken] = useState(() =>
    localStorage.getItem(refreshTokenKey),
  );

  const [user, setUser] = useState(null);

  const [userRoles, setUserRoles] = useState(null);

  const [currentRole, setCurrentRole] = useState(null);

  const [seconds, setSeconds] = useState(60);

  // ==================================================
  // User State API
  // ==================================================

  const updateUser = useCallback((newUser) => {
    setUser(newUser ?? null);
  }, []);

  const updateUserRoles = useCallback((roles) => {
    setUserRoles(roles ?? null);
  }, []);

  const updateCurrentRole = useCallback((role) => {
    setCurrentRole(role ?? null);
  }, []);

  // ==================================================
  // Clear Authentication State
  // ==================================================

  const clearAuthState = useCallback(() => {
    setAccessToken(null);
    setRefreshToken(null);

    setUser(null);
    setUserRoles(null);
    setCurrentRole(null);

    localStorage.removeItem(accessTokenKey);
    localStorage.removeItem(refreshTokenKey);
  }, []);

  // ==================================================
  // Get Current User
  // ==================================================

  const me = useCallback(async () => {
    if (!accessToken) {
      return false;
    }

    /*
     * اگر برای همین accessToken یک درخواست /me
     * در حال اجراست، همان Promise را برگردان.
     *
     * این بخش از درخواست تکراری در React StrictMode
     * و سایر اجرای همزمان جلوگیری می‌کند.
     */

    if (meRequestRef.current && meRequestRef.current.token === accessToken) {
      return meRequestRef.current.promise;
    }

    const request = (async () => {
      try {
        const response = await axios.get(`${baseURL}/me`, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });

        if (response?.status >= 200 && response?.status <= 206) {
          const data = response?.data;

          const authenticatedUser = data?.user ?? null;

          setUser(authenticatedUser);

          setUserRoles(authenticatedUser?.roles ?? null);

          setCurrentRole(data?.current_role ?? null);

          return true;
        }

        return false;
      } catch (error) {
        console.error("Error in /me:", error);

        return false;
      }
    })();

    meRequestRef.current = {
      token: accessToken,
      promise: request,
    };

    try {
      return await request;
    } finally {
      /*
       * فقط همان درخواست جاری پاک شود.
       */
      if (meRequestRef.current?.promise === request) {
        meRequestRef.current = null;
      }
    }
  }, [accessToken]);

  // ==================================================
  // Logout
  // ==================================================

  const logout = useCallback(async () => {
    const token = accessToken;

    try {
      if (token) {
        await axios.post(`${baseURL}/logout`, null, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      }
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      clearAuthState();

      /*
       * location را dependency قرار نمی‌دهیم.
       * در نتیجه تغییر route باعث ساخته شدن logout جدید
       * نمی‌شود.
       */
      if (window.location.pathname !== "/login") {
        navigate("/login", {
          replace: true,
        });
      }
    }
  }, [accessToken, clearAuthState, navigate]);

  // ==================================================
  // Authentication Initialization
  // ==================================================

  useEffect(() => {
    let cancelled = false;

    const initializeAuth = async () => {
      if (!accessToken) {
        if (!cancelled) {
          setUser(null);
          setUserRoles(null);
          setCurrentRole(null);
          setAuthLoading(false);
          isAuthInitializedRef.current = true;
        }
        return;
      }

      if (!isAuthInitializedRef.current) {
        setAuthLoading(true);
      }

      const success = await me();

      if (cancelled) return;

      if (!success) {
        isAuthInitializedRef.current = true;
        await logout();
        return;
      }

      isAuthInitializedRef.current = true;
      setAuthLoading(false);
    };

    initializeAuth();

    return () => {
      cancelled = true;
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accessToken]);

  // ==================================================
  // New Active Code
  // ==================================================

  const newActiveCode = useCallback(
    async (username = null) => {
      if (isSendingCode) {
        return;
      }

      try {
        setIsSendingCode(true);

        const response = await axios.post(`${baseURL}/new/active/code`, {
          username,
        });

        const data = response?.data;

        if (data?.status === 200) {
          handleOpenSnackbar({
            message: data.message,
          });

          setSeconds(60);
        }
      } catch (error) {
        const message = error?.response?.data?.errors?.popup?.[0];

        if (message) {
          handleOpenSnackbar({
            severity: "error",
            message,
          });
        }
      } finally {
        setIsSendingCode(false);
      }
    },
    [handleOpenSnackbar, isSendingCode],
  );

  // ==================================================
  // New Temporary Code
  // ==================================================

  const newTemporaryCode = useCallback(
    async (username = null) => {
      if (isSendingCode) {
        return;
      }

      try {
        setIsSendingCode(true);

        const response = await axios.post(`${baseURL}/new/temporary/code`, {
          username,
        });

        const data = response?.data;

        if (data?.status === 200) {
          handleOpenSnackbar({
            message: data.message,
          });

          setSeconds(60);
        }
      } catch (error) {
        const message = error?.response?.data?.errors?.popup?.[0];

        if (message) {
          handleOpenSnackbar({
            severity: "error",
            message,
          });
        }
      } finally {
        setIsSendingCode(false);
      }
    },
    [handleOpenSnackbar, isSendingCode],
  );

  // ==================================================
  // Register
  // ==================================================

  const register = useCallback(
    async (username, password, confirmPassword) => {
      try {
        const response = await axios.post(`${baseURL}/register`, {
          username,
          password,
          password_confirmation: confirmPassword,
        });

        const data = response?.data;

        if (response?.status >= 200 && response?.status <= 206) {
          handleOpenSnackbar({
            message: data?.message,
          });

          navigate(`/active-account/${username}`);

          return true;
        }

        return false;
      } catch (error) {
        handleOpenSnackbar({
          severity: "error",
          message: error?.response?.data?.message,
        });

        return false;
      }
    },
    [handleOpenSnackbar, navigate],
  );

  // ==================================================
  // Login
  // ==================================================

  const login = useCallback(
    async (username, password, remember) => {
      try {
        const response = await axios.post(`${baseURL}/login`, {
          username,
          password,
          remember,
        });

        const data = response?.data;

        if (response?.status >= 200 && response?.status <= 206) {
          const newAccessToken = data?.access_token;

          const newRefreshToken = data?.refresh_token;

          if (!newAccessToken) {
            throw new Error("Access token was not returned.");
          }

          /*
           * Authentication قبلی پاک شود.
           */
          setUser(null);
          setUserRoles(null);
          setCurrentRole(null);

          /*
           * Token جدید
           */
          setAccessToken(newAccessToken);

          setRefreshToken(newRefreshToken ?? null);

          /*
           * localStorage
           */
          localStorage.setItem(accessTokenKey, newAccessToken);

          if (newRefreshToken) {
            localStorage.setItem(refreshTokenKey, newRefreshToken);
          } else {
            localStorage.removeItem(refreshTokenKey);
          }

          return true;
        }

        return false;
      } catch (error) {
        handleOpenSnackbar({
          severity: "error",
          message:
            error?.response?.data?.message || "ورود به حساب کاربری انجام نشد",
        });

        return false;
      }
    },
    [handleOpenSnackbar],
  );

  // ==================================================
  // Switch Role
  // ==================================================

  const switchRole = useCallback(
    async (role_id) => {
      if (!accessToken) {
        return false;
      }

      try {
        const response = await axios.post(
          `${baseURL}/switch-role`,
          {
            role_id,
          },
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          },
        );

        if (response?.status >= 200 && response?.status <= 206) {
          handleOpenSnackbar({
            message: response?.data?.message,
          });

          /*
           * دریافت مجدد user، roles و current_role
           */
          return await me();
        }

        return false;
      } catch (error) {
        handleOpenSnackbar({
          severity: "error",
          message: error?.response?.data?.message,
        });

        return false;
      }
    },
    [accessToken, handleOpenSnackbar, me],
  );

  // ==================================================
  // Context Data
  // ==================================================

  const contextData = useMemo(
    () => ({
      // Constants
      baseURL,
      accessTokenKey,
      refreshTokenKey,

      // Loading
      authLoading,
      setAuthLoading,

      // Verification
      isSendingCode,
      setIsSendingCode,

      seconds,
      setSeconds,

      // User
      user,
      updateUser,

      // Roles
      userRoles,
      updateUserRoles,

      currentRole,
      updateCurrentRole,

      // Tokens
      accessToken,
      setAccessToken,

      refreshToken,
      setRefreshToken,

      // Authentication
      register,
      login,
      me,
      switchRole,
      logout,

      // Verification codes
      newActiveCode,
      newTemporaryCode,
    }),
    [
      authLoading,

      isSendingCode,
      seconds,

      user,
      userRoles,
      currentRole,

      accessToken,
      refreshToken,

      updateUser,
      updateUserRoles,
      updateCurrentRole,

      register,
      login,
      me,
      switchRole,
      logout,

      newActiveCode,
      newTemporaryCode,
    ],
  );

  // ==================================================
  // Render
  // ==================================================

  return (
    <AuthContext.Provider value={contextData}>
      {authLoading ? null : children}
    </AuthContext.Provider>
  );
};
