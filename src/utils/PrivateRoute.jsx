import { Navigate, Outlet, useLocation } from "react-router-dom";

import { useContext } from "react";
import AuthContext from "../context/AuthContext";

const PrivateRoute = () => {
  const { user, currentRole, authLoading } = useContext(AuthContext);
  const location = useLocation();

  // هنوز وضعیت احراز هویت مشخص نشده
  if (authLoading) {
    return null;
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  const hasPermission = (key) => {
    return currentRole?.permissions?.some(
      (permission) => permission.key === key,
    );
  };

  const path = location.pathname;

  // ==========================================================
  // Routes that only require authentication
  // ==========================================================

  const staticAllowedPaths = [
    // Dashboard
    "/dashboard",

    // Instagram
    "/instagram",
    "/instagram/accounts",
    "/instagram/accounts/add",

    // Automations
    "/automations",
    "/automations/create",
    "/automations/comments",
    "/automations/direct",
    "/automations/story",
    "/automations/mentions",
    "/automations/keywords",
    "/automations/rules",

    // Messages
    "/messages",
    "/messages/automatic",
    "/messages/active",

    // Comments
    "/comments",
    "/comments/automatic",
    "/comments/rules",

    // AI
    "/ai",
    "/ai/settings",
    "/ai/personality",
    "/ai/knowledge",
    "/ai/test",

    // Links
    "/links",
    "/links/smart",
    "/links/list",

    // Reports
    "/reports",
    "/reports/automation",
    "/reports/messages",
    "/reports/comments",
    "/reports/ai",

    // Subscription
    "/subscription",
    "/subscription/plans",
    "/subscription/payments",
    "/subscription/invoices",

    // Notifications
    "/notifications",

    // User
    "/profile",
    "/account",
    "/user/reset/password",

    // Settings
    "/settings",
    "/settings/general",
    "/settings/notifications",
    "/settings/security",
    "/settings/ai",
    "/settings/instagram",
  ];

  // ==========================================================
  // Permission-based routes
  // ==========================================================

  const dynamicPaths = {};

  const permissionPaths = {};

  // ==========================================================
  // Access
  // ==========================================================

  if (
    staticAllowedPaths.includes(path) ||
    dynamicPaths[path] === true ||
    permissionPaths[path] === true
  ) {
    return <Outlet />;
  }

  return (
    <Navigate
      to={path.startsWith("/admin") ? "/errors/403" : "/errors/404"}
      replace
    />
  );
};

export default PrivateRoute;
