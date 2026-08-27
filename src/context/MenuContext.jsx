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
  LinkOutlined,
  DashboardOutlined,
  TextsmsOutlined,
  CommentOutlined,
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
      isPublic: true,
      permissionKey: "",
      icon: <GavelOutlined fontSize="small" />,
      badge: "",
      title: "قوانین و مقررات",
      path: "privacy",
      children: [],
    },
    {
      id: 2,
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
      id: 3,
      isPublic: true,
      permissionKey: "",
      icon: <ShoppingCartOutlined fontSize="small" />,
      badge: "",
      title: "سبد خرید",
      path: "cart",
      children: [],
    },
    {
      id: 4,
      isPublic: false,
      permissionKey: "users.manage",
      icon: <GroupOutlined fontSize="small" />,
      badge: "",
      title: "مدیریت کاربران",
      path: "admin/users",
      children: [],
    },
    {
      id: 5,
      isPublic: false,
      permissionKey: "contact.manage",
      icon: <InfoRounded fontSize="small" />,
      badge: "",
      title: "مدیریت تماس با ما",
      path: "admin/contacts",
      children: [],
    },
    {
      id: 6,
      isPublic: false,
      permissionKey: "faqs.manage",
      icon: <HelpOutlineOutlined fontSize="small" />,
      badge: "",
      title: "مدیریت سوال‌های متداول",
      path: "admin/faqs",
      children: [],
    },
    {
      id: 7,
      isPublic: false,
      permissionKey: "privacies.manage",
      icon: <GavelOutlined fontSize="small" />,
      badge: "",
      title: "مدیریت قوانین و مقررات",
      path: "admin/privacies",
      children: [],
    },
    {
      id: 8,
      isPublic: false,
      permissionKey: "settings.manage",
      icon: <SettingsRounded fontSize="small" />,
      badge: "",
      title: "مدیریت تنظیمات",
      path: "admin/settings",
      children: [],
    },
    {
      id: 9,
      isPublic: false,
      permissionKey: "roles.manage",
      icon: <SecurityOutlined fontSize="small" />,
      badge: "",
      title: "نقش‌ها و مجوزها",
      path: "admin/roles",
      children: [],
    },
    {
      id: 10,
      isPublic: true,
      permissionKey: null,
      icon: <Instagram fontSize="small" />,
      badge: "",
      title: "تست زیرمنو",
      path: null,
      children: [
        {
          id: 10.1,
          isPublic: true,
          permissionKey: "instagram.connection.manage",
          icon: <LinkOutlined fontSize="small" />,
          badge: "",
          title: "زیرمنو یک",
          path: "",
          children: [],
        },
        {
          id: 10.2,
          isPublic: true,
          permissionKey: "instagram.triggers.manage",
          icon: <GavelOutlined fontSize="small" />,
          badge: "",
          title: "زیرمنو دو",
          path: "",
          children: [],
        },
        {
          id: 10.3,
          isPublic: true,
          permissionKey: "instagram.dm_flow.manage",
          icon: <DashboardOutlined fontSize="small" />,
          badge: "",
          title: "زیرمنو سه",
          path: "",
          children: [],
        },
        {
          id: 10.4,
          isPublic: true,
          permissionKey: "instagram.conversations.read",
          icon: <TextsmsOutlined fontSize="small" />,
          badge: "",
          title: "زیرمنو چهار",
          path: "",
          children: [],
        },
        {
          id: 10.5,
          isPublic: true,
          permissionKey: "instagram.comment_logs.manage",
          icon: <CommentOutlined fontSize="small" />,
          badge: "",
          title: "زیرمنو پنج",
          path: "",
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
