import { createContext, useContext, useState } from "react";
import useServices from "../utils/useServices";
import AuthContext from "./AuthContext";

const RolesContext = createContext(null);
RolesContext.displayName = "RolesContext";

export default RolesContext;

export const RolesContextProvider = ({ children }) => {
  const { getMethod, postMethodByPageId } = useServices();
  const { user, userRoles, currentRole } = useContext(AuthContext);

  const [roles, setRoles] = useState({
    loading: false,
    roles: [],
    status: 0,
  });

  const [rolesPaginated, setRolesPaginated] = useState({
    loading: false,
    roles: [],
    status: 0,
    pagination: {
      page: 1,
      rows: 10,
      from: 0,
      to: 0,
      total: 0,
      lastPage: 1,
    },
  });

  const [selectedRow, setSelectedRow] = useState("");
  const [selectedRole, setSelectedRole] = useState(currentRole?.id || "");

  async function getRoles() {
    setRoles((prev) => ({ ...prev, loading: true }));

    try {
      const response = await getMethod("/roles");
      const data = await response?.data;
      const status = response?.status ?? 0; // اگر response undefined بود، 0 ذخیره می‌شود
      setRoles((prev) => ({ ...prev, status }));

      if (status >= 200 && status <= 206) {
        setRoles((prev) => ({
          ...prev,
          roles: data,
          status: response?.status,
        }));
      }
    } catch (ex) {
      console.error(ex);
    } finally {
      setRoles((prev) => ({ ...prev, loading: false }));
    }
  }

  async function getRolesPaginated() {
    setRolesPaginated((prev) => ({ ...prev, loading: true }));

    try {
      const obj = {
        page: roles?.pagination?.page,
        rows: roles?.pagination?.rows,
      };

      const response = await postMethodByPageId("/roles/list", obj);
      const data = await response?.data;
      const status = response?.status ?? 0; // اگر response undefined بود، 0 ذخیره می‌شود
      setRolesPaginated((prev) => ({ ...prev, status }));

      if (status >= 200 && status <= 206) {
        setRolesPaginated((prev) => ({
          ...prev,
          roles: data.data,
          pagination: {
            ...prev.pagination,
            from: data.from ?? 0,
            to: data.to ?? 0,
            total: data.total,
            lastPage: data.last_page,
          },
        }));
      }
    } catch (ex) {
      console.error(ex);
    } finally {
      setRolesPaginated((prev) => ({ ...prev, loading: false }));
    }
  }

  const setActiveRole = (optionValue) => {
    if (selectedRole === optionValue) {
      const selected = userRoles.find((item) => item.id === optionValue);
      return lblRole + " " + selected?.role_name + " " + is_active;
    }
  };

  const getActiveRole = () => {
    const optionValue = Number(user?.current_login_role_id);
    if (selectedRole === optionValue) {
      const selected = userRoles.find((item) => item.id === optionValue);
      return selected?.role_name;
    }
  };

  const contextData = {
    roles,
    setRoles,
    rolesPaginated,
    setRolesPaginated,
    selectedRow,
    setSelectedRow,
    selectedRole,
    setSelectedRole,
    getRoles,
    getRolesPaginated,
    setActiveRole,
    getActiveRole,
  };

  return (
    <RolesContext.Provider value={contextData}>
      {children}
    </RolesContext.Provider>
  );
};
