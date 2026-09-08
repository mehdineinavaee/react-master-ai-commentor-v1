import { useContext } from "react";
import { Navigate, Outlet, useLocation, useParams } from "react-router-dom";
import AuthContext from "../context/AuthContext";

const PrivateRoute = () => {
  const { user, currentRole } = useContext(AuthContext);
  const location = useLocation();
  const { id, roleId } = useParams();

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  const hasPermission = (key) => {
    return currentRole?.permissions?.some((p) => p.key === key);
  };

  const path = location.pathname;

  // هیچ مجوز خاصی نمی‌خواد، فقط کافی است کاربر لاگین باشد
  const staticAllowedPaths = [
    "/dashboard",
    "/profile",
    "/user/reset/password"
  ];

  // به مجوز نیاز دارند و پارامتری هستند
  const dynamicPaths = {
    [`/admin/users/${id}`]: hasPermission("users.read"),
    [`/admin/roles/${roleId}/permissions`]: hasPermission("users.manage"),
    [`/admin/contacts/${id}`]: hasPermission("contact.manage"),
  };

  // به مجوز نیاز دارند و غیر پارامتری هستند
  const permissionPaths = {
    "/admin/contacts": hasPermission("contact.manage"),
    "/admin/faqs": hasPermission("faqs.manage"),
    "/admin/privacies": hasPermission("privacies.manage"),
    "/admin/roles": hasPermission("roles.manage"),
    "/admin/settings": hasPermission("settings.manage"),
    "/admin/users": hasPermission("users.manage"),
  };

  if (
    staticAllowedPaths.includes(path) ||
    dynamicPaths[path] === true ||
    permissionPaths[path] === true
  ) {
    return <Outlet />;
  }

  return (
    <Navigate to={path.startsWith("/admin") ? "/errors/403" : "/errors/404"} />
  );
};

export default PrivateRoute;
