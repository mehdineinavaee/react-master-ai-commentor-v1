import { createContext, useContext, useEffect, useState } from "react";
import AuthContext from "./AuthContext";

import {
  HomeOutlined,
  AddCircleOutlineOutlined,
  AutoAwesomeOutlined,
  AutoGraphOutlined,
  AutoStoriesOutlined,
  CommentOutlined,
  DashboardOutlined,
  DescriptionOutlined,
  GavelOutlined,
  HelpOutlineOutlined,
  Instagram,
  LinkOutlined,
  LockResetOutlined,
  ManageAccountsOutlined,
  MarkChatUnreadOutlined,
  MenuBookOutlined,
  MessageOutlined,
  NotificationsNoneOutlined,
  PaymentsOutlined,
  PersonOutlineOutlined,
  PsychologyOutlined,
  ReceiptLongOutlined,
  RuleOutlined,
  SecurityOutlined,
  SettingsOutlined,
  SmartToyOutlined,
  TuneOutlined,
  AccountBalanceWalletOutlined,
  SupportAgentOutlined,
} from "@mui/icons-material";

const MenuContext = createContext();
MenuContext.displayName = "MenuContext";

export default MenuContext;

export const MenuContextProvider = ({ children }) => {
  const { user, currentRole } = useContext(AuthContext);

  const [displayMenu, setDisplayMenu] = useState([]);
  const [mobileMenu, setMobileMenu] = useState([]);
  const [desktopMenu, setDesktopMenu] = useState([]);
  const [secondarySettingsItem, setSecondarySettingsItem] = useState(false);

  // ============================================================
  // Navigation Menu Definition
  // ============================================================

  const pages = [
    // ============================================================
    // DASHBOARD
    // ============================================================

    {
      id: "dashboard",
      type: "page",
      title: "داشبورد",
      path: "/dashboard",
      icon: <DashboardOutlined fontSize="small" />,
      badge: "",
      auth: "required",
      permission: null,
      children: [],
    },

    // ============================================================
    // INSTAGRAM MANAGEMENT
    // ============================================================

    {
      id: "instagram-management",
      type: "group",
      title: "اینستاگرام",
      path: null,
      icon: <Instagram fontSize="small" />,
      badge: "",
      auth: "required",
      permission: null,
      children: [
        {
          id: "instagram",
          type: "group",
          title: "حساب‌های اینستاگرام",
          path: null,
          icon: <Instagram fontSize="small" />,
          badge: "",
          auth: "required",
          permission: null,
          children: [
            {
              id: "instagram-accounts",
              type: "page",
              title: "حساب‌های متصل",
              path: "/instagram/accounts",
              icon: <Instagram fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
            {
              id: "instagram-account-add",
              type: "page",
              title: "افزودن حساب",
              path: "/instagram/accounts/add",
              icon: <AddCircleOutlineOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
          ],
        },

        {
          id: "automations",
          type: "group",
          title: "اتوماسیون",
          path: null,
          icon: <AutoAwesomeOutlined fontSize="small" />,
          badge: "",
          auth: "required",
          permission: null,
          children: [
            {
              id: "automations-list",
              type: "page",
              title: "همه اتوماسیون‌ها",
              path: "/automations",
              icon: <RuleOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
            {
              id: "automation-create",
              type: "page",
              title: "ایجاد اتوماسیون",
              path: "/automations/create",
              icon: <AddCircleOutlineOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
            {
              id: "automation-comment-direct",
              type: "page",
              title: "کامنت → دایرکت",
              path: "/automations/comments",
              icon: <CommentOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
            {
              id: "automation-direct",
              type: "page",
              title: "دایرکت خودکار",
              path: "/automations/direct",
              icon: <MessageOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
            {
              id: "automation-story",
              type: "page",
              title: "پاسخ به استوری",
              path: "/automations/story",
              icon: <AutoStoriesOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
            {
              id: "automation-mentions",
              type: "page",
              title: "منشن",
              path: "/automations/mentions",
              icon: <MarkChatUnreadOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
            {
              id: "automation-keywords",
              type: "page",
              title: "کلمات کلیدی",
              path: "/automations/keywords",
              icon: <TuneOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
            {
              id: "automation-rules",
              type: "page",
              title: "قوانین اتوماسیون",
              path: "/automations/rules",
              icon: <RuleOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
          ],
        },

        {
          id: "messages",
          type: "group",
          title: "پیام‌ها",
          path: null,
          icon: <MessageOutlined fontSize="small" />,
          badge: "",
          auth: "required",
          permission: null,
          children: [
            {
              id: "messages-all",
              type: "page",
              title: "همه دایرکت‌ها",
              path: "/messages",
              icon: <MessageOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
            {
              id: "messages-automatic",
              type: "page",
              title: "پیام‌های خودکار",
              path: "/messages/automatic",
              icon: <AutoAwesomeOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
            {
              id: "messages-active",
              type: "page",
              title: "گفتگوهای فعال",
              path: "/messages/active",
              icon: <MarkChatUnreadOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
          ],
        },

        {
          id: "comments",
          type: "group",
          title: "کامنت‌ها",
          path: null,
          icon: <CommentOutlined fontSize="small" />,
          badge: "",
          auth: "required",
          permission: null,
          children: [
            {
              id: "comments-all",
              type: "page",
              title: "همه کامنت‌ها",
              path: "/comments",
              icon: <CommentOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
            {
              id: "comments-automatic",
              type: "page",
              title: "پاسخ‌های خودکار",
              path: "/comments/automatic",
              icon: <AutoAwesomeOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
            {
              id: "comments-rules",
              type: "page",
              title: "قوانین کامنت",
              path: "/comments/rules",
              icon: <RuleOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
          ],
        },
      ],
    },

    // ============================================================
    // AI
    // ============================================================

    {
      id: "ai",
      type: "group",
      title: "هوش مصنوعی",
      path: null,
      icon: <SmartToyOutlined fontSize="small" />,
      badge: "",
      auth: "required",
      permission: null,
      children: [
        {
          id: "ai-center",
          type: "page",
          title: "مرکز هوش مصنوعی",
          path: "/ai",
          icon: <AutoAwesomeOutlined fontSize="small" />,
          badge: "",
          auth: "required",
          permission: null,
          children: [],
        },
        {
          id: "ai-settings",
          type: "page",
          title: "تنظیمات AI",
          path: "/ai/settings",
          icon: <SettingsOutlined fontSize="small" />,
          badge: "",
          auth: "required",
          permission: null,
          children: [],
        },
        {
          id: "ai-personality",
          type: "page",
          title: "شخصیت AI",
          path: "/ai/personality",
          icon: <PsychologyOutlined fontSize="small" />,
          badge: "",
          auth: "required",
          permission: null,
          children: [],
        },
        {
          id: "ai-knowledge",
          type: "page",
          title: "دانش کسب‌وکار",
          path: "/ai/knowledge",
          icon: <MenuBookOutlined fontSize="small" />,
          badge: "",
          auth: "required",
          permission: null,
          children: [],
        },
        {
          id: "ai-test",
          type: "page",
          title: "تست AI",
          path: "/ai/test",
          icon: <SmartToyOutlined fontSize="small" />,
          badge: "",
          auth: "required",
          permission: null,
          children: [],
        },
      ],
    },

    // ============================================================
    // TOOLS
    // ============================================================

    {
      id: "tools",
      type: "group",
      title: "ابزارها",
      path: null,
      icon: <TuneOutlined fontSize="small" />,
      badge: "",
      auth: "required",
      permission: null,
      children: [
        {
          id: "links",
          type: "group",
          title: "لینک‌ها",
          path: null,
          icon: <LinkOutlined fontSize="small" />,
          badge: "",
          auth: "required",
          permission: null,
          children: [
            {
              id: "links-smart",
              type: "page",
              title: "لینک‌های هوشمند",
              path: "/links/smart",
              icon: <AutoAwesomeOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
            {
              id: "links-list",
              type: "page",
              title: "لینک‌های من",
              path: "/links/list",
              icon: <LinkOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
          ],
        },

        {
          id: "reports",
          type: "group",
          title: "گزارش‌ها",
          path: null,
          icon: <AutoGraphOutlined fontSize="small" />,
          badge: "",
          auth: "required",
          permission: null,
          children: [
            {
              id: "reports-overview",
              type: "page",
              title: "گزارش کلی",
              path: "/reports",
              icon: <AutoGraphOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
            {
              id: "reports-automation",
              type: "page",
              title: "گزارش اتوماسیون",
              path: "/reports/automation",
              icon: <RuleOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
            {
              id: "reports-messages",
              type: "page",
              title: "گزارش دایرکت",
              path: "/reports/messages",
              icon: <MessageOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
            {
              id: "reports-comments",
              type: "page",
              title: "گزارش کامنت",
              path: "/reports/comments",
              icon: <CommentOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
            {
              id: "reports-ai",
              type: "page",
              title: "گزارش AI",
              path: "/reports/ai",
              icon: <SmartToyOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
          ],
        },
      ],
    },

    // ============================================================
    // FINANCE & ACCOUNT
    // ============================================================

    {
      id: "account-management",
      type: "group",
      title: "مالی و حساب",
      path: null,
      icon: <AccountBalanceWalletOutlined fontSize="small" />,
      badge: "",
      auth: "required",
      permission: null,
      children: [
        {
          id: "user-account",
          type: "group",
          title: "حساب کاربری",
          path: null,
          icon: <ManageAccountsOutlined fontSize="small" />,
          badge: "",
          auth: "required",
          permission: null,
          children: [
            {
              id: "profile",
              type: "page",
              title: "پروفایل",
              path: "/profile",
              icon: <PersonOutlineOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
            {
              id: "account",
              type: "page",
              title: "حساب من",
              path: "/account",
              icon: <ManageAccountsOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
            {
              id: "change-password",
              type: "page",
              title: "تغییر رمز عبور",
              path: "/user/reset/password",
              icon: <LockResetOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
          ],
        },

        {
          id: "subscription",
          type: "group",
          title: "اشتراک و مالی",
          path: null,
          icon: <AccountBalanceWalletOutlined fontSize="small" />,
          badge: "",
          auth: "required",
          permission: null,
          children: [
            {
              id: "subscription-current",
              type: "page",
              title: "اشتراک من",
              path: "/subscription",
              icon: <AccountBalanceWalletOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
            {
              id: "subscription-plans",
              type: "page",
              title: "پلن‌ها",
              path: "/subscription/plans",
              icon: <DescriptionOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
            {
              id: "subscription-payments",
              type: "page",
              title: "پرداخت‌ها",
              path: "/subscription/payments",
              icon: <PaymentsOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
            {
              id: "subscription-invoices",
              type: "page",
              title: "فاکتورها",
              path: "/subscription/invoices",
              icon: <ReceiptLongOutlined fontSize="small" />,
              badge: "",
              auth: "required",
              permission: null,
              children: [],
            },
          ],
        },

        {
          id: "notifications",
          type: "page",
          title: "اعلان‌ها",
          path: "/notifications",
          icon: <NotificationsNoneOutlined fontSize="small" />,
          badge: "",
          auth: "required",
          permission: null,
          children: [],
        },
      ],
    },

    // ============================================================
    // SETTINGS
    // ============================================================

    {
      id: "settings",
      type: "group",
      title: "تنظیمات",
      path: null,
      icon: <SettingsOutlined fontSize="small" />,
      badge: "",
      auth: "required",
      permission: null,
      children: [
        {
          id: "settings-general",
          type: "page",
          title: "تنظیمات عمومی",
          path: "/settings/general",
          icon: <SettingsOutlined fontSize="small" />,
          badge: "",
          auth: "required",
          permission: null,
          children: [],
        },
        {
          id: "settings-notifications",
          type: "page",
          title: "اعلان‌ها",
          path: "/settings/notifications",
          icon: <NotificationsNoneOutlined fontSize="small" />,
          badge: "",
          auth: "required",
          permission: null,
          children: [],
        },
        {
          id: "settings-security",
          type: "page",
          title: "امنیت",
          path: "/settings/security",
          icon: <SecurityOutlined fontSize="small" />,
          badge: "",
          auth: "required",
          permission: null,
          children: [],
        },
        {
          id: "settings-ai",
          type: "page",
          title: "تنظیمات AI",
          path: "/settings/ai",
          icon: <SmartToyOutlined fontSize="small" />,
          badge: "",
          auth: "required",
          permission: null,
          children: [],
        },
        {
          id: "settings-instagram",
          type: "page",
          title: "تنظیمات اینستاگرام",
          path: "/settings/instagram",
          icon: <Instagram fontSize="small" />,
          badge: "",
          auth: "required",
          permission: null,
          children: [],
        },
      ],
    },

    // ============================================================
    // HELP
    // ============================================================

    {
      id: "help",
      type: "group",
      title: "راهنما",
      path: null,
      icon: <HelpOutlineOutlined fontSize="small" />,
      badge: "",
      auth: "any",
      permission: null,
      children: [
        {
          id: "help-faq",
          type: "page",
          title: "پرسش‌های متداول",
          path: "/help/faq",
          icon: <HelpOutlineOutlined fontSize="small" />,
          badge: "",
          auth: "any",
          permission: null,
          children: [],
        },
        {
          id: "help-tutorials",
          type: "page",
          title: "آموزش",
          path: "/help/tutorials",
          icon: <MenuBookOutlined fontSize="small" />,
          badge: "",
          auth: "any",
          permission: null,
          children: [],
        },
        {
          id: "help-contact",
          type: "page",
          title: "تماس با پشتیبانی",
          path: "/help/contact",
          icon: <SupportAgentOutlined fontSize="small" />,
          badge: "",
          auth: "any",
          permission: null,
          children: [],
        },
        {
          id: "privacy",
          type: "page",
          title: "قوانین و مقررات",
          path: "/help/privacy",
          icon: <GavelOutlined fontSize="small" />,
          badge: "",
          auth: "any",
          permission: null,
          children: [],
        },
      ],
    },
  ];

  // ============================================================
  // Permission Keys
  // ============================================================

  const permissionKeys =
    currentRole?.permissions?.map((permission) => permission.key) || [];

  // ============================================================
  // Authentication
  // ============================================================

  const hasAuthAccess = (item) => {
    switch (item.auth) {
      case "required":
        return !!user;

      case "guest":
        return !user;

      case "any":
      default:
        return true;
    }
  };

  // ============================================================
  // Permission
  // ============================================================

  const hasPermission = (item) => {
    if (!item.permission) {
      return true;
    }

    return permissionKeys.includes(item.permission);
  };

  // ============================================================
  // Filter Menu
  // ============================================================

  const filterPages = (items = [], mobile = false) => {
    return items
      .map((item) => {
        if (mobile && item.mobile === false) {
          return null;
        }

        const filteredChildren = item.children?.length
          ? filterPages(item.children, mobile)
          : [];

        const authAccess = hasAuthAccess(item);
        const permissionAccess = hasPermission(item);

        /*
         * Group
         */
        if (item.type === "group") {
          if (authAccess && permissionAccess && filteredChildren.length > 0) {
            return {
              ...item,
              children: filteredChildren,
            };
          }

          return null;
        }

        /*
         * Page
         */
        if (authAccess && permissionAccess) {
          return {
            ...item,
            children: filteredChildren,
          };
        }

        return null;
      })
      .filter(Boolean);
  };

  // ============================================================
  // Build Help Menu
  // ============================================================
  /*
   * Logged in:
   *
   *   راهنما
   *      ├── پرسش‌های متداول
   *      ├── آموزش
   *      ├── تماس با پشتیبانی
   *      └── قوانین و مقررات
   *
   * Guest:
   *
   *   پرسش‌های متداول
   *   آموزش
   *   تماس با پشتیبانی
   *   قوانین و مقررات
   */

  const buildHelpMenu = (items = []) => {
    const result = [];

    items.forEach((item) => {
      if (item.id === "help") {
        if (user) {
          /*
           * کاربر لاگین‌شده:
           * خود Help به همراه children
           */
          result.push(item);
        } else {
          /*
           * مهمان:
           * children به‌صورت آیتم‌های مستقل
           */
          if (item.children?.length) {
            result.push(...item.children);
          }
        }

        return;
      }

      result.push(item);
    });

    return result;
  };

  // ============================================================
  // Build Desktop Menu
  // ============================================================

  const buildDesktopMenu = (items = []) => {
    const result = [];

    /*
     * Dashboard / Home
     */
    if (user) {
      result.push({
        id: "dashboard",
        type: "page",
        title: "داشبورد",
        path: "/dashboard",
        icon: <DashboardOutlined fontSize="small" />,
        badge: "",
        auth: "required",
        permission: null,
        children: [],
      });
    } else {
      result.push({
        id: "home",
        type: "page",
        title: "خانه",
        path: "/",
        icon: <HomeOutlined fontSize="small" />,
        badge: "",
        auth: "guest",
        permission: null,
        children: [],
      });
    }

    /*
     * سایر آیتم‌ها
     */
    return [
      ...result,
      ...buildHelpMenu(items.filter((item) => item.id !== "dashboard")),
    ];
  };

  // ============================================================
  // Build Mobile Menu
  // ============================================================

  const buildMobileMenu = (items = []) => {
    const result = [];

    /*
     * Dashboard / Home
     */
    if (user) {
      const dashboard = items.find((item) => item.id === "dashboard");

      if (dashboard) {
        result.push(dashboard);
      }
    } else {
      result.push({
        id: "home",
        type: "page",
        title: "خانه",
        path: "/",
        icon: <HomeOutlined fontSize="small" />,
        badge: "",
        auth: "guest",
        permission: null,
        children: [],
      });
    }

    /*
     * سایر آیتم‌ها
     *
     * کاربر مهمان:
     * آیتم‌های Help مستقل نمایش داده می‌شوند.
     *
     * کاربر لاگین‌شده:
     * Help به‌صورت گروه باقی می‌ماند.
     */
    result.push(
      ...buildHelpMenu(
        items.filter((item) => item.id !== "dashboard" && item.id !== "home"),
      ),
    );

    return result;
  };

  // ============================================================
  // Update Menus
  // ============================================================

  useEffect(() => {
    /*
     * ابتدا احراز هویت و permissionها اعمال می‌شوند.
     */
    const filteredPages = filterPages(pages, false);
    const filteredMobilePages = filterPages(pages, true);

    /*
     * Desktop
     */
    const filteredDesktopPages = buildDesktopMenu(filteredPages);

    /*
     * Mobile
     */
    const filteredMobileMenu = buildMobileMenu(filteredMobilePages);

    /*
     * Store menus
     */
    setDisplayMenu(filteredPages);
    setMobileMenu(filteredMobileMenu);
    setDesktopMenu(filteredDesktopPages);

    /*
     * Settings permission
     */
    const hasSettingsPermission =
      !!user && permissionKeys.includes("settings.read");

    setSecondarySettingsItem(hasSettingsPermission);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, currentRole]);

  // ============================================================
  // Context
  // ============================================================

  return (
    <MenuContext.Provider
      value={{
        pages: displayMenu,
        mobilePages: mobileMenu,
        desktopPages: desktopMenu,
        secondarySettingsItem,
      }}
    >
      {children}
    </MenuContext.Provider>
  );
};
