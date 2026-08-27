import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useSnackbarContext } from "./SnackbarContext";

const baseURL = '/api/v1';
const accessTokenKey = "access_token";
const refreshTokenKey = "refresh_token";

const AuthContext = createContext(null);
AuthContext.displayName = "AuthContext";

export default AuthContext;

export const AuthContextProvider = ({ children }) => {
  const navigate = useNavigate();
  const { handleOpenSnackbar } = useSnackbarContext();
  const [loading, setLoading] = useState(false);
  const [accessToken, setAccessToken] = useState(() =>
    localStorage.getItem(accessTokenKey)
      ? localStorage.getItem(accessTokenKey)
      : null
  );
  const [refreshToken, setRefreshToken] = useState(() =>
    localStorage.getItem(refreshTokenKey)
      ? localStorage.getItem(refreshTokenKey)
      : null
  );
  const [user, setUser] = useState(null);
  const [userRoles, setUserRoles] = useState(null);
  const [currentRole, setCurrentRole] = useState(null);
  const [seconds, setSeconds] = useState(60);

  useEffect(() => {
    const init = async () => {
      if (accessToken) {
        await me();
      } else {
        setLoading(true);
        setUser(null);
        setUserRoles(null);
        setCurrentRole(null);
        setLoading(false);
      }
    };

    init();
  }, [accessToken]);

  const newActiveCode = async (countryId = null, username = null) => {
    try {
      const obj = {
        country_id: countryId,
        username: username,
      };

      const response = await axios.post(`${baseURL}/new/active/code`, obj);
      const data = await response?.data;

      if (data?.status === 200) {
        handleOpenSnackbar({ message: data.message });
        setSeconds(60);
      } else {
        alert("چیزی اشتباه پیش رفت!");
      }
    } catch (ex) {
      if (ex.response?.data?.errors?.popup) {
        handleOpenSnackbar({ severity: "error", message: ex.response.data.errors.popup[0] });
      }
    }
  };

  const newTemporaryCode = async (countryId = null, username = null) => {
    try {
      const obj = {
        country_id: countryId,
        username: username,
      };

      const response = await axios.post(`${baseURL}/new/temporary/code`, obj);
      const data = await response?.data;

      if (data?.status === 200) {
        handleOpenSnackbar({ message: data.message });
        setSeconds(60);
      } else {
        alert("چیزی اشتباه پیش رفت!");
      }
    } catch (ex) {
      if (ex.response?.data?.errors?.popup) {
        handleOpenSnackbar({ severity: "error", message: ex.response.data.errors.popup[0] });
      }
    }
  };

  const register = async (
    countryId,
    username,
    password,
    passwordConfirm
  ) => {
    const response = await axios.post(`${baseURL}/register`, {
      country_id: countryId,
      username: username,
      password: password,
      password_confirmation: passwordConfirm,
    });

    const data = await response?.data;

    if (response?.status >= 200 && response?.status <= 206) {
      handleOpenSnackbar({ message: data.message });
      navigate(`/active-account/${countryId}/${username}`);
    } else {
      alert("چیزی اشتباه پیش رفت!");
    }
  };

  const login = async (countryId, username, password, remember) => {
    try {
      const response = await axios.post(`${baseURL}/login`, {
        country_id: countryId,
        username: username,
        password: password,
        remember: remember,
      });

      const data = await response?.data;

      if (response?.status >= 200 && response?.status <= 206) {
        setAccessToken(data.access_token);
        setRefreshToken(data.refresh_token);
        localStorage.setItem(accessTokenKey, data.access_token);
        localStorage.setItem(refreshTokenKey, data.refresh_token);
      } else {
        alert("چیزی اشتباه پیش رفت!");
      }
    } catch (error) {
      handleOpenSnackbar({ severity: "error", message: error?.response?.data?.message });
    }
  };

  const me = async () => {
    setLoading(true);

    try {
      const response = await axios.get(`${baseURL}/me`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      if (response?.status >= 200 && response?.status <= 206) {
        setUser(response?.data?.user);
        setUserRoles(response?.data?.user?.roles);
        setCurrentRole(response?.data?.current_role);
      }
    } catch (error) {
      console.error("Error in /me:", error);
      logout();
    }

    setLoading(false);
  };

  const switchRole = async (role_id) => {
    try {
      const response = await axios.post(
        `${baseURL}/switch-role`,
        { role_id: role_id },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      if (response?.status >= 200 && response?.status <= 206) {
        handleOpenSnackbar({ message: response.data.message });
        await me();
        return true;
      } else {
        alert("چیزی اشتباه پیش رفت!");
      }
    } catch (error) {
      handleOpenSnackbar({ severity: "error", message: error?.response?.data?.message });
    }
  };

  const logout = async () => {
    try {
      await axios.post(`${baseURL}/logout`, null, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setAccessToken(null);
      setRefreshToken(null);
      setUser(null);
      setUserRoles(null);
      localStorage.removeItem(accessTokenKey);
      localStorage.removeItem(refreshTokenKey);
      navigate("/login");
    }
  };

  const contextData = {
    baseURL,
    accessTokenKey,
    refreshTokenKey,
    loading,
    setLoading,
    user: user,
    setUser: setUser,
    userRoles: userRoles,
    setUserRoles: setUserRoles,
    currentRole: currentRole,
    setCurrentRole: setCurrentRole,
    accessToken: accessToken,
    setAccessToken: setAccessToken,
    refreshToken: refreshToken,
    setRefreshToken: setRefreshToken,
    newActiveCode: newActiveCode,
    newTemporaryCode: newTemporaryCode,
    seconds: seconds,
    setSeconds: setSeconds,
    register: register,
    login: login,
    me: me,
    switchRole,
    logout: logout,
  };

  return (
    <AuthContext.Provider value={contextData}>
      {loading ? null : children}
    </AuthContext.Provider>
  );
};
