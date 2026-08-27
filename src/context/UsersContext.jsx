import { createContext, useContext, useState } from "react";
import useServices from "./../utils/useServices";
import SettingsContext from "./SettingsContext";

const UsersContext = createContext();
UsersContext.displayName = "UsersContext";

export default UsersContext;

export const UsersContextProvider = (props) => {
  const { postMethodByPageId, getMethod } = useServices();
  const { settings } = useContext(SettingsContext);
  const baseProfileUrl = "/storage/profiles/";

  const [users, setUsers] = useState({
    loading: false,
    users: [],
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

  const [user, setUser] = useState({
    loading: false,
    user: [],
    userCategories: [],
    userCourses: [],
    status: 0,
  });

  const [selectedRow, setSelectedRow] = useState("");

  async function getUsers() {
    setUsers(prev => ({ ...prev, loading: true }));

    try {
      const obj = {
        page: users.pagination.page,
        rows: settings?.settings?.user_rows ?? users.pagination.rows,
      };

      const response = await postMethodByPageId("/users/list", obj);
      const data = await response?.data;
      const status = response?.status ?? 0; // اگر response undefined بود، 0 ذخیره می‌شود
      setUsers(prev => ({ ...prev, status }));

      if (status >= 200 && status <= 206) {
        setUsers(prev => ({
          ...prev,
          users: data.data,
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
      setUsers(prev => ({ ...prev, loading: false }));
    }
  }

  async function getUserById(userId) {
    setUser(prev => ({ ...prev, loading: true }));

    try {
      const response = await getMethod("/users/" + userId);
      const data = await response?.data;
      const status = response?.status ?? 0; // اگر response undefined بود، 0 ذخیره می‌شود
      setUser(prev => ({ ...prev, status }));

      if (status >= 200 && status <= 206) {
        setUser(prev => ({
          ...prev,
          user: data?.user,
          userCategories: data?.user?.categories,
          userCourses: data?.courses,
        }));
      }
    } catch (ex) {
      console.error(ex);
    } finally {
      setUser(prev => ({ ...prev, loading: false }));
    }
  }

  const contextData = {
    baseProfileUrl,
    users, setUsers,
    user, setUser,
    selectedRow, setSelectedRow,
    getUsers,
    getUserById
  };

  return (
    <UsersContext.Provider value={contextData}>
      {props.children}
    </UsersContext.Provider>
  );
};
