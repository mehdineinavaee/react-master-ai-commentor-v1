import { createContext, useContext, useEffect, useState } from "react";
import useServices from "../utils/useServices";
import AuthContext from "./AuthContext";

const NotificationsContext = createContext(null);
NotificationsContext.displayName = "NotificationsContext";

export default NotificationsContext;

export const NotificationsContextProvider = ({ children }) => {
  const { postMethodByPageId, putMethodWithoutObj } = useServices();
  const { user } = useContext(AuthContext);

  const [unreadCount, setUnreadCount] = useState({
    loading: false,
    unreadCount: 0,
    status: 0,
  });

  const [notifications, setNotifications] = useState({
    loading: false,
    notifications: [],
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

  useEffect(() => {
    if (user) {
      fetchNotifications();
    }
    // eslint-disable-next-line
  }, [user]);

  const fetchNotifications = async () => {
    setNotifications(prev => ({ ...prev, loading: true }));

    try {
      const obj = {
        page: notifications.pagination.page,
        rows: notifications.pagination.rows,
      };

      const response = await postMethodByPageId("/notifications/list", obj);
      const data = await response?.data;
      const status = response?.status ?? 0; // اگر response undefined بود، 0 ذخیره می‌شود
      setNotifications(prev => ({ ...prev, status }));

      if (status >= 200 && status <= 206) {
        setNotifications(prev => ({
          ...prev,
          notifications: data?.notifications?.data,
          pagination: {
            ...prev.pagination,
            page: data.notifications.current_page,
            from: data.notifications.from ?? 0,
            to: data.notifications.to ?? 0,
            total: data.notifications.total,
            lastPage: data.notifications.last_page,
          },
        }));

        setUnreadCount(prev => ({ ...prev, unreadCount: data?.unread_count }));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setNotifications(prev => ({ ...prev, loading: false }));
    }
  };

  const markAsRead = async (id) => {
    try {
      if (!id) return;
      await putMethodWithoutObj(`/notifications/${id}/mark-read`);

      // حذف نوتیفیکیشن از لیست
      setNotifications(prev => ({
        ...prev,
        notifications: prev.notifications.filter(n => n.id !== id)
      }));

      // یک عدد از badge کم کن
      setUnreadCount(prev => ({
        ...prev,
        unreadCount: Math.max((prev.unreadCount || 0) - 1, 0)
      }));

    } catch (err) {
      console.error(err);
    }
  };

  const contextData = {
    unreadCount, setUnreadCount,
    notifications, setNotifications,
    fetchNotifications,
    markAsRead
  };

  return (
    <NotificationsContext.Provider value={contextData}>
      {children}
    </NotificationsContext.Provider>
  );
};
