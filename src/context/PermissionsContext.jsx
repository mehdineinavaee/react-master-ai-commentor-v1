import { createContext, useContext, useEffect, useState } from "react";
import useServices from "./../utils/useServices";
import { useSnackbarContext } from "./SnackbarContext";
import AuthContext from "./AuthContext";

const PermissionsContext = createContext([]);
PermissionsContext.displayName = "PermissionsContext";

export default PermissionsContext;

export const PermissionsContextProvider = ({ children }) => {
  const { handleOpenSnackbar } = useSnackbarContext();
  const { currentRole } = useContext(AuthContext);
  const { postMethodByPageId } = useServices();
  const [userPermissions, setUserPermissions] = useState([]);

  const [permissions, setPermissions] = useState({
    loading: false,
    permissions: [],
    selected: [],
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

  const [selectedPermissions, setSelectedPermissions] = useState([]);
  const [selectedRow, setSelectedRow] = useState(""); // برای اینکه وقتی روی سطر کلیک می شود تیک را بزند یا بردارد و نیازی نباشد حتماً روی چک باکس کلیک شود دیگر هیچ مزیتی ندارد این خط

  useEffect(() => {
    if (Array.isArray(currentRole?.permissions)) {
      setUserPermissions(currentRole?.permissions);
    } else {
      // وقتی logout شد یا role خالی شد
      setUserPermissions([]);
    }
    // eslint-disable-next-line
  }, [currentRole?.permissions]);

  async function getPermissionsByRoleId(roleId = null) {
    setPermissions((prev) => ({ ...prev, loading: true }));

    try {
      const obj = {
        page: permissions.pagination.page,
        rows: permissions.pagination.rows,
      };

      const response = await postMethodByPageId(
        `/roles/${roleId}/permissions/list`,
        obj,
      );
      const data = await response?.data;
      const status = response?.status ?? 0; // اگر response undefined بود، 0 ذخیره می‌شود
      setPermissions((prev) => ({ ...prev, status }));

      if (status >= 200 && status <= 206) {
        setPermissions((prev) => ({
          ...prev,
          permissions: data.data,
          selected: data.selected,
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
      console.error("PermissionsContext Error:", ex);
      if (ex.response && ex.response?.status === 422) {
        handleOpenSnackbar({
          severity: "error",
          message: ex.response.data.message,
        });
      }
    } finally {
      setPermissions((prev) => ({ ...prev, loading: false }));
    }
  }

  const contextData = {
    userPermissions,
    setUserPermissions,
    permissions,
    setPermissions,
    selectedPermissions,
    setSelectedPermissions,
    selectedRow,
    setSelectedRow,
    getPermissionsByRoleId,
  };

  return (
    <PermissionsContext.Provider value={contextData}>
      {children}
    </PermissionsContext.Provider>
  );
};
