import { useContext } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import AuthContext from "../context/AuthContext";

const PrivateRoute = () => {
  const { user, currentRole } = useContext(AuthContext);
  const location = useLocation();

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

  };

  // به مجوز نیاز دارند و غیر پارامتری هستند
  const permissionPaths = {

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
