import { createContext, useContext, useEffect, useState } from "react";
import AuthContext from "./AuthContext";

import {
  HelpOutlineOutlined,
  LockResetOutlined,
  SecurityOutlined,
  GavelOutlined,
  ShoppingCartOutlined,
  GroupOutlined,
  SettingsRounded,
  InfoRounded,
  Instagram,
  DashboardOutlined,
  TextsmsOutlined,
  AccountCircleOutlined,
  PersonOutlineOutlined,
  ManageAccountsOutlined,
} from "@mui/icons-material";

const MenuContext = createContext();
MenuContext.displayName = "MenuContext";

export default MenuContext;

export const MenuContextProvider = ({ children }) => {
  const { user, currentRole } = useContext(AuthContext);

  const [displayMenu, setDisplayMenu] = useState([]);
  const [mobileMenu, setMobileMenu] = useState([]);
  const [secondarySettingsItem, setSecondarySettingsItem] = useState(false);

  /*
   * ============================================================
   * Navigation Menu Definition
   * ============================================================
   *
   * type:
   *   page  => دارای route است
   *   group => فقط گروهی برای نمایش children است
   *
   * auth:
   *   any        => همه کاربران
   *   required   => فقط کاربران واردشده
   *   guest      => فقط کاربران واردنشده
   *
   * permission:
   *   null       => مجوز خاصی لازم نیست
   *   "xxx.xxx"  => کاربر باید این مجوز را داشته باشد
   */

  const pages = [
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

    {
      id: "cart",
      type: "page",
      title: "سبد خرید",
      path: "/cart",
      icon: <ShoppingCartOutlined fontSize="small" />,
      badge: "",
      auth: "any",
      permission: null,
      children: [],
    },

    {
      id: "user-account",
      type: "group",
      title: "حساب کاربری",
      path: null,
      icon: <AccountCircleOutlined fontSize="small" />,
      badge: "",
      auth: "required",
      permission: null,

      // در موبایل داخل Sidebar نمایش داده نشود
      mobile: false,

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
      id: "site-information",
      type: "group",
      title: "اطلاعات سایت",
      path: null,
      icon: <InfoRounded fontSize="small" />,
      badge: "",
      auth: "any",
      permission: null,
      children: [
        {
          id: "privacy",
          type: "page",
          title: "قوانین و مقررات",
          path: "/privacy",
          icon: <GavelOutlined fontSize="small" />,
          badge: "",
          auth: "any",
          permission: null,
          children: [],
        },

        {
          id: "faqs",
          type: "page",
          title: "پرسش‌های متداول",
          path: "/faqs",
          icon: <HelpOutlineOutlined fontSize="small" />,
          badge: "",
          auth: "any",
          permission: null,
          children: [],
        },

        {
          id: "contact",
          type: "page",
          title: "تماس با ما",
          path: "/contact",
          icon: <InfoRounded fontSize="small" />,
          badge: "",
          auth: "any",
          permission: null,
          children: [],
        },
      ],
    },

    {
      id: "system-management",
      type: "group",
      title: "مدیریت سامانه",
      path: null,
      icon: <SettingsRounded fontSize="small" />,
      badge: "",
      auth: "required",
      permission: null,
      children: [
        {
          id: "users",
          type: "page",
          title: "کاربران",
          path: "/admin/users",
          icon: <GroupOutlined fontSize="small" />,
          badge: "",
          auth: "required",
          permission: "users.manage",
          children: [],
        },

        {
          id: "roles",
          type: "page",
          title: "نقش‌ها و مجوزها",
          path: "/admin/roles",
          icon: <SecurityOutlined fontSize="small" />,
          badge: "",
          auth: "required",
          permission: "roles.manage",
          children: [],
        },

        {
          id: "settings",
          type: "page",
          title: "تنظیمات",
          path: "/admin/settings",
          icon: <SettingsRounded fontSize="small" />,
          badge: "",
          auth: "required",
          permission: "settings.manage",
          children: [],
        },
      ],
    },
  ];

  /*
   * ============================================================
   * Permission Keys
   * ============================================================
   */

  const permissionKeys =
    currentRole?.permissions?.map((permission) => permission.key) || [];

  /*
   * ============================================================
   * Check Authentication
   * ============================================================
   */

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

  /*
   * ============================================================
   * Check Permission
   * ============================================================
   */

  const hasPermission = (item) => {
    /*
     * اگر Permission تعریف نشده باشد،
     * نیازی به بررسی Permission نیست.
     */
    if (!item.permission) {
      return true;
    }

    return permissionKeys.includes(item.permission);
  };

  /*
   * ============================================================
   * Filter Menu
   * ============================================================
   */

  const filterPages = (items = [], mobile = false) => {
    return items
      .map((item) => {
        // آیتم‌هایی که نباید در موبایل نمایش داده شوند
        if (mobile && item.mobile === false) {
          return null;
        }

        const filteredChildren = item.children?.length
          ? filterPages(item.children, mobile)
          : [];

        const authAccess = hasAuthAccess(item);
        const permissionAccess = hasPermission(item);

        if (item.type === "group") {
          if (authAccess && filteredChildren.length > 0) {
            return {
              ...item,
              children: filteredChildren,
            };
          }

          return null;
        }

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

  /*
   * ============================================================
   * Update Display Menu
   * ============================================================
   */

  useEffect(() => {
    const filteredPages = filterPages(pages, false);
    const filteredMobilePages = filterPages(pages, true);

    setDisplayMenu(filteredPages);
    setMobileMenu(filteredMobilePages);

    /*
     * settings.read فقط برای secondary settings item
     */
    const hasSettingsPermission =
      !!user && permissionKeys.includes("settings.read");

    setSecondarySettingsItem(hasSettingsPermission);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, currentRole]);

  /*
   * ============================================================
   * Context
   * ============================================================
   */

  return (
    <MenuContext.Provider
      value={{
        pages: displayMenu,
        mobilePages: mobileMenu,
        secondarySettingsItem,
      }}
    >
      {children}
    </MenuContext.Provider>
  );
};
