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
} from "@mui/icons-material";

const MenuContext = createContext();
MenuContext.displayName = "MenuContext";

export default MenuContext;

export const MenuContextProvider = ({ children }) => {
  const { user, currentRole } = useContext(AuthContext);
  const [displayMenu, setDisplayMenu] = useState([]);
  const [secondarySettingsItem, setSecondarySettingsItem] = useState(false);
  const pages = [
    {
      id: 1,
      isPublic: false,
      onlyWhenLoggedIn: true,
      permissionKey: "",
      icon: <DashboardOutlined fontSize="small" />,
      badge: "",
      title: "داشبورد",
      path: "dashboard",
      children: [],
    },
    {
      id: 2,
      isPublic: true,
      permissionKey: "",
      icon: <GavelOutlined fontSize="small" />,
      badge: "",
      title: "قوانین و مقررات",
      path: "privacy",
      children: [],
    },
    {
      id: 3,
      isPublic: true,
      onlyWhenLoggedOut: true,
      permissionKey: "",
      icon: <LockResetOutlined fontSize="small" />,
      badge: "",
      title: "بازیابی رمز عبور",
      path: "recovery-password",
      children: [],
    },
    {
      id: 4,
      isPublic: true,
      permissionKey: "",
      icon: <ShoppingCartOutlined fontSize="small" />,
      badge: "",
      title: "سبد خرید",
      path: "cart",
      children: [],
    },
    {
      id: 5,
      isPublic: false,
      permissionKey: "users.manage",
      icon: <GroupOutlined fontSize="small" />,
      badge: "",
      title: "مدیریت کاربران",
      path: "admin/users",
      children: [],
    },
    {
      id: 6,
      isPublic: false,
      permissionKey: "contact.manage",
      icon: <InfoRounded fontSize="small" />,
      badge: "",
      title: "مدیریت تماس با ما",
      path: "admin/contacts",
      children: [],
    },
    {
      id: 7,
      isPublic: false,
      permissionKey: "faqs.manage",
      icon: <HelpOutlineOutlined fontSize="small" />,
      badge: "",
      title: "مدیریت پرسش‌های متداول",
      path: "admin/faqs",
      children: [],
    },
    {
      id: 8,
      isPublic: false,
      permissionKey: "privacies.manage",
      icon: <GavelOutlined fontSize="small" />,
      badge: "",
      title: "مدیریت قوانین و مقررات",
      path: "admin/privacies",
      children: [],
    },
    {
      id: 9,
      isPublic: false,
      permissionKey: "settings.manage",
      icon: <SettingsRounded fontSize="small" />,
      badge: "",
      title: "مدیریت تنظیمات",
      path: "admin/settings",
      children: [],
    },
    {
      id: 10,
      isPublic: false,
      permissionKey: "roles.manage",
      icon: <SecurityOutlined fontSize="small" />,
      badge: "",
      title: "نقش‌ها و مجوزها",
      path: "admin/roles",
      children: [],
    },
    {
      id: 11,
      isPublic: true,
      permissionKey: null,
      icon: <Instagram fontSize="small" />,
      badge: "",
      title: "زیر منوی آزمایشی",
      path: null,
      children: [
        {
          id: 11.1,
          isPublic: true,
          permissionKey: "instagram.triggers.manage",
          icon: <GavelOutlined fontSize="small" />,
          badge: "",
          title: "پرسش‌های متداول",
          path: "faqs",
          children: [],
        },
        {
          id: 11.2,
          isPublic: true,
          permissionKey: "instagram.dm_flow.manage",
          icon: <DashboardOutlined fontSize="small" />,
          badge: "",
          title: "تماس با ما",
          path: "/contact",
          children: [],
        },
        {
          id: 11.3,
          isPublic: true,
          permissionKey: "instagram.conversations.read",
          icon: <TextsmsOutlined fontSize="small" />,
          badge: "",
          title: "تنظیمات",
          path: "/settings",
          children: [],
        },
      ],
    },
  ];

  useEffect(() => {
    if (!user) {
      // فقط صفحات عمومی
      const publicPages = pages.filter((page) => page.isPublic);
      setDisplayMenu(publicPages);
      setSecondarySettingsItem(false);
    } else {
      // صفحات براساس مجوزها
      const filteredPages = filterPagesByPermissions();
      setDisplayMenu(filteredPages);
      // بررسی مجوز settings.read
      const permissionKeys = currentRole?.permissions?.map((p) => p.key);
      const hasSettingsPermission = permissionKeys?.includes("settings.read");
      if (hasSettingsPermission) {
        setSecondarySettingsItem(true);
      } else {
        setSecondarySettingsItem(false);
      }
    }
    // eslint-disable-next-line
  }, [user, currentRole]);

  const filterPagesByPermissions = (items = pages) => {
    const isLoggedIn = !!user;

    const permissionKeys = currentRole?.permissions?.map((p) => p.key) || [];

    return items
      .map((page) => {
        if (isLoggedIn && page.onlyWhenLoggedOut) {
          return null;
        }

        if (!isLoggedIn && page.onlyWhenLoggedIn) {
          return null;
        }

        const filteredChildren = page.children?.length
          ? filterPagesByPermissions(page.children)
          : [];

        const hasPermission =
          page.isPublic ||
          (page.permissionKey && permissionKeys.includes(page.permissionKey));

        if (hasPermission || filteredChildren.length > 0) {
          return {
            ...page,
            children: filteredChildren,
          };
        }

        return null;
      })
      .filter(Boolean);
  };

  return (
    <MenuContext.Provider value={{ pages: displayMenu, secondarySettingsItem }}>
      {children}
    </MenuContext.Provider>
  );
};
