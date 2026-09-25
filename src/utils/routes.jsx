import { useContext, lazy } from "react";
import { Navigate, Routes, Route, useLocation } from "react-router-dom";

import PrivateRoute from "../utils/PrivateRoute";
import AuthContext from "../context/AuthContext";
import Loading from "../components/Loading";

// ============================================================
// Auth
// ============================================================

const ChangePassword = lazy(() => import("../pages/change_password"));

const Register = lazy(() => import("../pages/register"));

const Login = lazy(() => import("../pages/login"));

const ActiveAccount = lazy(() => import("../pages/register/ActiveAccount"));

const RecoveryPassword = lazy(() => import("../pages/recovery_password"));

const TemporaryCode = lazy(
  () => import("../pages/recovery_password/TemporaryCode"),
);

// ============================================================
// Public
// ============================================================

const HomeComponent = lazy(() => import("../pages/home"));

const ErrorIndex = lazy(() => import("../errors/ErrorIndex"));

// ============================================================
// Dashboard
// ============================================================

const Dashboard = lazy(() => import("../pages/dashboard"));

// ============================================================
// Instagram
// ============================================================

const InstagramAccounts = lazy(() => import("../pages/instagram/accounts"));

const InstagramAccountAdd = lazy(
  () => import("../pages/instagram/accounts/AddAccount"),
);

// ============================================================
// Automations
// ============================================================

const Automations = lazy(() => import("../pages/automations"));

const AutomationCreate = lazy(() => import("../pages/automations/create"));

const AutomationComments = lazy(() => import("../pages/automations/comments"));

const AutomationDirect = lazy(() => import("../pages/automations/direct"));

const AutomationStory = lazy(() => import("../pages/automations/story"));

const AutomationMentions = lazy(() => import("../pages/automations/mentions"));

const AutomationKeywords = lazy(() => import("../pages/automations/keywords"));

const AutomationRules = lazy(() => import("../pages/automations/rules"));

// ============================================================
// Messages
// ============================================================

const Messages = lazy(() => import("../pages/messages"));

const AutomaticMessages = lazy(() => import("../pages/messages/automatic"));

const ActiveMessages = lazy(() => import("../pages/messages/active"));

// ============================================================
// Comments
// ============================================================

const Comments = lazy(() => import("../pages/comments"));

const AutomaticComments = lazy(() => import("../pages/comments/automatic"));

const CommentRules = lazy(() => import("../pages/comments/rules"));

// ============================================================
// AI
// ============================================================

const AI = lazy(() => import("../pages/ai"));

const AISettings = lazy(() => import("../pages/ai/settings"));

const AIPersonality = lazy(() => import("../pages/ai/personality"));

const AIKnowledge = lazy(() => import("../pages/ai/knowledge"));

const AITest = lazy(() => import("../pages/ai/test"));

// ============================================================
// Links
// ============================================================

const SmartLinks = lazy(() => import("../pages/links/smart"));

const LinksList = lazy(() => import("../pages/links/list"));

// ============================================================
// Reports
// ============================================================

const Reports = lazy(() => import("../pages/reports"));

const AutomationReports = lazy(() => import("../pages/reports/automation"));

const MessageReports = lazy(() => import("../pages/reports/messages"));

const CommentReports = lazy(() => import("../pages/reports/comments"));

const AIReports = lazy(() => import("../pages/reports/ai"));

// ============================================================
// Subscription
// ============================================================

const Subscription = lazy(() => import("../pages/subscription"));

const SubscriptionPlans = lazy(() => import("../pages/subscription/plans"));

const SubscriptionPayments = lazy(
  () => import("../pages/subscription/payments"),
);

const SubscriptionInvoices = lazy(
  () => import("../pages/subscription/invoices"),
);

// ============================================================
// Notifications
// ============================================================

const Notifications = lazy(() => import("../pages/notifications"));

// ============================================================
// User
// ============================================================

const Profile = lazy(() => import("../pages/profile"));

const Account = lazy(() => import("../pages/account"));

// ============================================================
// Settings
// ============================================================

const PublicSettings = lazy(() => import("../pages/settings/PublicSettings"));

const GeneralSettings = lazy(() => import("../pages/settings/general"));

const NotificationSettings = lazy(
  () => import("../pages/settings/notifications"),
);

const SecuritySettings = lazy(() => import("../pages/settings/security"));

const AISettingsPage = lazy(() => import("../pages/settings/ai"));

const InstagramSettings = lazy(() => import("../pages/settings/instagram"));

// ============================================================
// Help
// ============================================================

const Privacy = lazy(() => import("../pages/help/privacy"));

const Contact = lazy(() => import("../pages/help/contact"));

const Faq = lazy(() => import("../pages/help/faq"));

const Tutorials = lazy(() => import("../pages/help/tutorials"));

// ============================================================
// App Routes
// ============================================================

const AppRoutes = () => {
  const location = useLocation();

  const { authLoading, user } = useContext(AuthContext);

  return (
    <Routes>
      {/* ======================================================
          PRIVATE ROUTES
      ====================================================== */}

      <Route element={<PrivateRoute />}>
        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Instagram */}
        <Route
          path="/instagram"
          element={<Navigate to="/instagram/accounts" replace />}
        />

        <Route path="/instagram/accounts" element={<InstagramAccounts />} />

        <Route
          path="/instagram/accounts/add"
          element={<InstagramAccountAdd />}
        />

        {/* Automations */}
        <Route path="/automations" element={<Automations />} />

        <Route path="/automations/create" element={<AutomationCreate />} />

        <Route path="/automations/comments" element={<AutomationComments />} />

        <Route path="/automations/direct" element={<AutomationDirect />} />

        <Route path="/automations/story" element={<AutomationStory />} />

        <Route path="/automations/mentions" element={<AutomationMentions />} />

        <Route path="/automations/keywords" element={<AutomationKeywords />} />

        <Route path="/automations/rules" element={<AutomationRules />} />

        {/* Messages */}
        <Route path="/messages" element={<Messages />} />

        <Route path="/messages/automatic" element={<AutomaticMessages />} />

        <Route path="/messages/active" element={<ActiveMessages />} />

        {/* Comments */}
        <Route path="/comments" element={<Comments />} />

        <Route path="/comments/automatic" element={<AutomaticComments />} />

        <Route path="/comments/rules" element={<CommentRules />} />

        {/* AI */}
        <Route path="/ai" element={<AI />} />

        <Route path="/ai/settings" element={<AISettings />} />

        <Route path="/ai/personality" element={<AIPersonality />} />

        <Route path="/ai/knowledge" element={<AIKnowledge />} />

        <Route path="/ai/test" element={<AITest />} />

        {/* Links */}
        <Route path="/links" element={<Navigate to="/links/smart" replace />} />

        <Route path="/links/smart" element={<SmartLinks />} />

        <Route path="/links/list" element={<LinksList />} />

        {/* Reports */}
        <Route path="/reports" element={<Reports />} />

        <Route path="/reports/automation" element={<AutomationReports />} />

        <Route path="/reports/messages" element={<MessageReports />} />

        <Route path="/reports/comments" element={<CommentReports />} />

        <Route path="/reports/ai" element={<AIReports />} />

        {/* Subscription */}
        <Route path="/subscription" element={<Subscription />} />

        <Route path="/subscription/plans" element={<SubscriptionPlans />} />

        <Route
          path="/subscription/payments"
          element={<SubscriptionPayments />}
        />

        <Route
          path="/subscription/invoices"
          element={<SubscriptionInvoices />}
        />

        {/* Notifications */}
        <Route path="/notifications" element={<Notifications />} />

        {/* User */}
        <Route path="/profile" element={<Profile />} />

        <Route path="/account" element={<Account />} />

        <Route path="/user/reset/password" element={<ChangePassword />} />

        {/* Settings */}
        <Route
          path="/settings"
          element={<Navigate to="/settings/general" replace />}
        />

        <Route path="/settings/general" element={<GeneralSettings />} />

        <Route
          path="/settings/notifications"
          element={<NotificationSettings />}
        />

        <Route path="/settings/security" element={<SecuritySettings />} />

        <Route path="/settings/ai" element={<AISettingsPage />} />

        <Route path="/settings/instagram" element={<InstagramSettings />} />
      </Route>

      {/* ======================================================
          PUBLIC ROUTES
      ====================================================== */}

      <Route path="/help" element={<Navigate to="/help/faq" replace />} />

      <Route path="/help/faq" element={<Faq />} />

      <Route path="/help/tutorials" element={<Tutorials />} />

      <Route path="/help/contact" element={<Contact />} />

      <Route path="help/privacy" element={<Privacy />} />

      <Route path="/errors/:code" element={<ErrorIndex />} />

      {/* ======================================================
          AUTH DEPENDENT ROUTES
      ====================================================== */}

      <Route
        path="/"
        element={
          user !== null ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <HomeComponent />
          )
        }
      />

      <Route
        path="/register"
        element={
          user !== null ? <Navigate to="/profile" replace /> : <Register />
        }
      />

      <Route
        path="/active-account/:username"
        element={
          user !== null ? <Navigate to="/profile" replace /> : <ActiveAccount />
        }
      />

      <Route
        path="/recovery-password"
        element={
          user !== null ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <RecoveryPassword />
          )
        }
      />

      <Route
        path="/recovery-password/:username"
        element={
          user !== null ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <TemporaryCode />
          )
        }
      />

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
              <Navigate to="/profile" replace />
            ) : location?.state?.from?.pathname ? (
              <Navigate to={location.state.from.pathname} replace />
            ) : (
              <Navigate to="/dashboard" replace />
            )
          ) : (
            <Login />
          )
        }
      />

      {/* 404 */}
      <Route path="*" element={<ErrorIndex />} />
    </Routes>
  );
};

export default AppRoutes;
