import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import useServices from "../utils/useServices";
import AuthContext from "./AuthContext";

const NotificationsContext = createContext(null);
NotificationsContext.displayName = "NotificationsContext";

export default NotificationsContext;

export const NotificationsContextProvider = ({ children }) => {
  const { postMethodByPageId, putMethodWithoutObj } = useServices();
  const { user } = useContext(AuthContext);

  // =========================================================
  // State
  // =========================================================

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

  // =========================================================
  // Refs
  // =========================================================

  const fetchedUserIdRef = useRef(null);

  // =========================================================
  // Fetch Notifications
  // =========================================================

  const fetchNotifications = useCallback(
    async (page = 1, rows = 10) => {
      setNotifications((prev) => ({
        ...prev,
        loading: true,
      }));

      try {
        const obj = {
          page,
          rows,
        };

        const response = await postMethodByPageId("/notifications/list", obj);

        const data = response?.data;
        const status = response?.status ?? 0;

        if (status >= 200 && status <= 206) {
          const notificationData = data?.notifications;

          setNotifications((prev) => ({
            ...prev,
            status,
            notifications: notificationData?.data ?? [],
            pagination: {
              ...prev.pagination,
              page: notificationData?.current_page ?? page,
              from: notificationData?.from ?? 0,
              to: notificationData?.to ?? 0,
              total: notificationData?.total ?? 0,
              lastPage: notificationData?.last_page ?? 1,
            },
          }));

          setUnreadCount((prev) => ({
            ...prev,
            unreadCount: data?.unread_count ?? 0,
          }));
        } else {
          setNotifications((prev) => ({
            ...prev,
            status,
          }));
        }
      } catch (error) {
        console.error("Error fetching notifications:", error);
      } finally {
        setNotifications((prev) => ({
          ...prev,
          loading: false,
        }));
      }
    },
    [postMethodByPageId],
  );

  // =========================================================
  // Initial Fetch
  // =========================================================

  useEffect(() => {
    const userId = user?.id;

    if (!userId) {
      fetchedUserIdRef.current = null;
      return;
    }

    // جلوگیری از درخواست تکراری برای همان کاربر
    if (fetchedUserIdRef.current === userId) {
      return;
    }

    fetchedUserIdRef.current = userId;

    fetchNotifications();
  }, [user?.id, fetchNotifications]);

  // =========================================================
  // Mark As Read
  // =========================================================

  const markAsRead = useCallback(
    async (id) => {
      if (!id) return;

      try {
        await putMethodWithoutObj(`/notifications/${id}/mark-read`);

        setNotifications((prev) => ({
          ...prev,
          notifications: prev.notifications.filter(
            (notification) => notification.id !== id,
          ),
        }));

        setUnreadCount((prev) => ({
          ...prev,
          unreadCount: Math.max((prev.unreadCount || 0) - 1, 0),
        }));
      } catch (error) {
        console.error("Error marking notification as read:", error);
      }
    },
    [putMethodWithoutObj],
  );

  // =========================================================
  // Context Value
  // =========================================================

  const contextData = useMemo(
    () => ({
      unreadCount,
      setUnreadCount,

      notifications,
      setNotifications,

      fetchNotifications,
      markAsRead,
    }),
    [unreadCount, notifications, fetchNotifications, markAsRead],
  );

  // =========================================================
  // Render
  // =========================================================

  return (
    <NotificationsContext.Provider value={contextData}>
      {children}
    </NotificationsContext.Provider>
  );
};
