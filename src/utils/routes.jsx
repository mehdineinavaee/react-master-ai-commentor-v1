import { useContext, lazy } from "react";
import { Navigate, Routes, Route, useLocation } from "react-router-dom";
import PrivateRoute from "../utils/PrivateRoute";
import AuthContext from "../context/AuthContext";
import Loading from "../components/Loading";

const ChangePassword = lazy(
  () => import("../pages/change_password"),
);
const Register = lazy(() => import("../pages/register"));
const Login = lazy(() => import("../pages/login"));
const ActiveAccount = lazy(() => import("../pages/register/ActiveAccount"));
const RecoveryPassword = lazy(() => import("../pages/recovery_password"));
const TemporaryCode = lazy(
  () => import("../pages/recovery_password/TemporaryCode"),
);
const Dashboard = lazy(() => import("../pages/dashboard"));
const HomeComponent = lazy(() => import("../pages/home"));
const Privacy = lazy(() => import("../pages/privacy"));
const Cart = lazy(() => import("../pages/cart"));
const Contact = lazy(() => import("../pages/contact"));
const PublicSettings = lazy(() => import("../pages/settings/PublicSettings"));
const Profile = lazy(() => import("../pages/profile"));
const Faqs = lazy(() => import("../pages/faqs"));
const ErrorIndex = lazy(() => import("../errors/ErrorIndex"));

const AppRoutes = () => {
  const location = useLocation();
  const { authLoading, user } = useContext(AuthContext);

  return (
    <Routes>
      {/* Start Private Routes */}
      <Route element={<PrivateRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/user/reset/password" element={<ChangePassword />} />
      </Route>
      {/* End Private Routes */}

      {/* Start Public Routes */}
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/faqs" element={<Faqs />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/settings" element={<PublicSettings />} />
      <Route path="/errors/:code" element={<ErrorIndex />} />
      <Route path="*" element={<ErrorIndex />} />
      {/* End Public Routes */}

      {/* Start Routes are Depends on User */}
      <Route path="/" exact element={user !== null ? <Dashboard /> : <HomeComponent />} />
      <Route
        path="/register"
        element={user !== null ? <Navigate to="/profile" /> : <Register />}
      />
      <Route
        path="/active-account/:username"
        element={user !== null ? <Navigate to="/profile" /> : <ActiveAccount />}
      />
      <Route path="/recovery-password" element={user !== null ? <Navigate to="/dashboard" /> : <RecoveryPassword />} />
      <Route path="/recovery-password/:username" element={user !== null ? <Navigate to="/dashboard" /> : <TemporaryCode />} />
      <Route
        path="/login"
        element={
          authLoading ? (
            <Loading />
          ) : user !== null ? (
              !user?.first_name ||
              !user?.last_name ||
              !user?.profile?.province_id ||
              !user?.profile?.city_id ||
              !user?.profile?.address ||
              !user?.profile?.zip_code ? (
              <Navigate to="/profile" />
            ) : location?.state?.from?.pathname ? (
              <Navigate to={location.state.from.pathname} />
            ) : (
              <Navigate to="/dashboard" />
            )
          ) : (
            <Login />
          )
        }
      />
      {/* End Routes are Depends on User */}
    </Routes>
  );
};

export default AppRoutes;
