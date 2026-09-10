import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import useServices from "./../utils/useServices";
import SettingsContext from "./SettingsContext";

const UsersContext = createContext(null);
UsersContext.displayName = "UsersContext";

export default UsersContext;

export const UsersContextProvider = ({ children }) => {
  const { postMethodByPageId, getMethod } = useServices();
  const { settings } = useContext(SettingsContext);

  const baseProfileUrl = "/storage/profile_images/";

  // ==================================================
  // Users List
  // ==================================================

  const [users, setUsers] = useState({
    loading: false,
    data: [],
    status: 0,
    pagination: {
      page: 1,
      rows: 12,
      from: 0,
      to: 0,
      total: 0,
      lastPage: 1,
    },
  });

  // ==================================================
  // User Details
  // ==================================================

  const [userDetails, setUserDetails] = useState({
    loading: false,
    user: null,
    userCategories: [],
    userCourses: [],
    status: 0,
  });

  // ==================================================
  // Selected Row
  // ==================================================

  const [selectedRow, setSelectedRow] = useState("");

  const updateSelectedRow = useCallback((value) => {
    setSelectedRow(value ?? "");
  }, []);

  // ==================================================
  // Get Users
  // ==================================================

  const getUsers = useCallback(async () => {
    setUsers((prev) => ({
      ...prev,
      loading: true,
    }));

    try {
      const obj = {
        page: users.pagination.page,
        rows: settings?.settings?.user_rows ?? users.pagination.rows,
      };

      const response = await postMethodByPageId("/users/list", obj);

      const data = response?.data;
      const status = response?.status ?? 0;

      if (status >= 200 && status <= 206) {
        setUsers((prev) => ({
          ...prev,
          status,
          data: data?.users ?? [],
          pagination: {
            ...prev.pagination,
            from: data?.from ?? 0,
            to: data?.to ?? 0,
            total: data?.total ?? 0,
            lastPage: data?.last_page ?? 1,
          },
        }));
      } else {
        setUsers((prev) => ({
          ...prev,
          status,
        }));
      }
    } catch (error) {
      console.error("Error in getUsers:", error);

      setUsers((prev) => ({
        ...prev,
        status: error?.response?.status ?? 0,
      }));
    } finally {
      setUsers((prev) => ({
        ...prev,
        loading: false,
      }));
    }
  }, [
    postMethodByPageId,
    settings?.settings?.user_rows,
    users.pagination.page,
    users.pagination.rows,
  ]);

  // ==================================================
  // Get User By ID
  // ==================================================

  const getUserById = useCallback(
    async (userId) => {
      if (!userId) return;

      setUserDetails((prev) => ({
        ...prev,
        loading: true,
      }));

      try {
        const response = await getMethod(`/users/${userId}`);

        const data = response?.data;
        const status = response?.status ?? 0;

        if (status >= 200 && status <= 206) {
          setUserDetails({
            loading: false,
            user: data?.user ?? null,
            userCategories: data?.user?.categories ?? [],
            userCourses: data?.courses ?? [],
            status,
          });

          return;
        }

        setUserDetails((prev) => ({
          ...prev,
          status,
        }));
      } catch (error) {
        console.error("Error in getUserById:", error);

        setUserDetails((prev) => ({
          ...prev,
          status: error?.response?.status ?? 0,
        }));
      } finally {
        setUserDetails((prev) => ({
          ...prev,
          loading: false,
        }));
      }
    },
    [getMethod],
  );

  // ==================================================
  // Context Data
  // ==================================================

  const contextData = useMemo(
    () => ({
      // Constants
      baseProfileUrl,

      // Users list
      users,

      // User details
      userDetails,

      // Selected row
      selectedRow,
      updateSelectedRow,

      // Actions
      getUsers,
      getUserById,
    }),
    [users, userDetails, selectedRow, updateSelectedRow, getUsers, getUserById],
  );

  // ==================================================
  // Provider
  // ==================================================

  return (
    <UsersContext.Provider value={contextData}>
      {children}
    </UsersContext.Provider>
  );
};
