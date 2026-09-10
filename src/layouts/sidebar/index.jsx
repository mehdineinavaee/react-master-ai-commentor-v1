import React, { useContext, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Fade } from "react-awesome-reveal";

import AuthContext from "../../context/AuthContext";
import UsersContext from "../../context/UsersContext";
import MenuContext from "../../context/MenuContext";
import { useDialogContext } from "../../context/DialogContext";

import ShowAvatar from "../../components/ShowAvatar";

import {
  Box,
  Drawer,
  Divider,
  Typography,
  IconButton,
  Stack,
  Avatar,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
} from "@mui/material";

import {
  Close,
  ExpandLess,
  ExpandMore,
  Login,
  AppRegistrationRounded,
} from "@mui/icons-material";

import OptionsMenu from "./OptionsMenu";
import SitemarkIcon from "../components/SitemarkIcon";

function SidebarMenuItems({
  items,
  navigate,
  closeDrawer,
  pathname,
  level = 0,
}) {
  const [openItems, setOpenItems] = useState({});

  const handleToggle = (id) => {
    setOpenItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <List disablePadding>
      {items?.map((item) => {
        const hasChildren = item.children?.length > 0;
        const isOpen = !!openItems[item.id];

        const isSelected = !!item.path && pathname === item.path;

        return (
          <React.Fragment key={item.id}>
            <ListItem
              disablePadding
              sx={{
                display: "block",
              }}
            >
              <ListItemButton
                selected={isSelected}
                onClick={() => {
                  // دارای زیرمنو
                  if (hasChildren) {
                    handleToggle(item.id);
                    return;
                  }

                  // آیتم معمولی
                  if (item.path) {
                    navigate(item.path);
                    closeDrawer();
                  }
                }}
                sx={{
                  pl: 2 + level * 2,
                }}
              >
                {item.icon && <ListItemIcon>{item.icon}</ListItemIcon>}

                <ListItemText primary={item.title} />

                {hasChildren && (isOpen ? <ExpandLess /> : <ExpandMore />)}
              </ListItemButton>
            </ListItem>

            {/* Children */}
            {hasChildren && (
              <Collapse in={isOpen} timeout="auto" unmountOnExit>
                <SidebarMenuItems
                  items={item.children}
                  navigate={navigate}
                  closeDrawer={closeDrawer}
                  pathname={pathname}
                  level={level + 1}
                />
              </Collapse>
            )}
          </React.Fragment>
        );
      })}
    </List>
  );
}

function Sidebar({ state, toggleDrawer }) {
  const navigate = useNavigate();
  const location = useLocation();

  const { user, currentRole } = useContext(AuthContext);

  const { baseProfileUrl } = useContext(UsersContext);

  const { mobilePages } = useContext(MenuContext);

  const { handleOpenDialog } = useDialogContext();

  /*
   * بستن Sidebar
   *
   * toggleDrawer یک تابع سازنده است که
   * با toggleDrawer("left", false)
   * یک event handler برمی‌گرداند.
   */
  const handleCloseDrawer = () => {
    toggleDrawer("left", false)();
  };

  /*
   * منوهای مخصوص کاربر مهمان
   */
  const secondaryListItems = [
    {
      id: "register",
      icon: <AppRegistrationRounded fontSize="small" />,
      title: "ایجاد حساب کاربری",
      path: "/register",
    },
    {
      id: "login",
      icon: <Login fontSize="small" />,
      title: "ورود به حساب",
      path: "/login",
    },
  ];

  /*
   * نمایش پروفایل
   */
  const handleOpenProfile = () => {
    handleOpenDialog("lg", "", <ShowAvatar user={user} />);
  };

  return (
    <Box>
      <Drawer
        anchor="left"
        open={state.left}
        onClose={toggleDrawer("left", false)}
        slotProps={{
          paper: {
            sx: {
              width: 300,
            },
          },
        }}
      >
        {/* =========================
            Header
        ========================== */}

        <ListItem
          disablePadding
          sx={{
            py: 1,
          }}
        >
          <ListItemButton
            sx={{
              minHeight: 64,
              px: 2,
            }}
          >
            <ListItemText
              onClick={() => handlePath("/")}
              sx={{
                display: "flex",
                alignItems: "center",
              }}
            >
              <Fade triggerOnce>
                <SitemarkIcon />
              </Fade>
            </ListItemText>

            <ListItemIcon
              sx={{
                minWidth: 0,
                ml: 1,
              }}
            >
              <Fade triggerOnce>
                <IconButton onClick={handleCloseDrawer}>
                  <Close />
                </IconButton>
              </Fade>
            </ListItemIcon>
          </ListItemButton>
        </ListItem>

        <Divider />

        {/* =========================
            Main Content
        ========================== */}

        <Stack
          sx={{
            flexGrow: 1,
            p: 1,
            justifyContent: "space-between",
          }}
        >
          {/* =========================
              Main Navigation
          ========================== */}

          <List dense>
            <SidebarMenuItems
              items={mobilePages}
              navigate={navigate}
              closeDrawer={handleCloseDrawer}
              pathname={location.pathname}
            />
          </List>

          {/* =========================
              Guest Actions
          ========================== */}

          {!user && (
            <List dense>
              {secondaryListItems.map((item) => (
                <ListItem
                  key={item.id}
                  disablePadding
                  sx={{
                    display: "block",
                  }}
                >
                  <ListItemButton
                    selected={location.pathname === item.path}
                    onClick={() => {
                      navigate(item.path);
                      handleCloseDrawer();
                    }}
                  >
                    <ListItemIcon>{item.icon}</ListItemIcon>

                    <ListItemText primary={item.title} />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          )}
        </Stack>

        {/* =========================
            User Account
        ========================== */}

        {user && (
          <Stack
            direction="row"
            sx={{
              p: 2,
              gap: 1,
              alignItems: "center",
              borderTop: "1px solid",
              borderColor: "divider",
            }}
          >
            {/* Avatar */}

            <IconButton onClick={handleOpenProfile}>
              <Avatar
                alt={user?.last_name}
                src={baseProfileUrl + user?.profile?.image.trim()}
                sx={{
                  width: 56,
                  height: 56,
                }}
              />
            </IconButton>

            {/* User Info */}

            <Box
              sx={{
                mr: "auto",
              }}
            >
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 500,
                  lineHeight: "16px",
                }}
              >
                {user?.full_name}
              </Typography>

              <Typography
                variant="caption"
                sx={{
                  color: "text.secondary",
                }}
              >
                {currentRole?.role_name}
              </Typography>
            </Box>

            {/* Account Menu */}

            <OptionsMenu />
          </Stack>
        )}
      </Drawer>
    </Box>
  );
}

export default Sidebar;
