import React, { useContext, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Fade } from "react-awesome-reveal";

import AuthContext from "../../context/AuthContext";
import UsersContext from "../../context/UsersContext";
import MenuContext from "../../context/MenuContext";
import { useDialogContext } from "../../context/DialogContext";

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
  const profileImage = user?.profile?.image?.trim();

  const { mobilePages } = useContext(MenuContext);

  const { handleOpenDialog, getAvatarDialog } = useDialogContext();
  const [pendingDialog, setPendingDialog] = useState(null);

  const handleDrawerExited = () => {
    if (!pendingDialog) return;

    // آزاد کردن focus از Drawer
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }

    handleOpenDialog(pendingDialog);

    setPendingDialog(null);
  };

  const handleCloseDrawer = () => {
    toggleDrawer("left", false)();
  };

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

  const handleShowAvatar = () => {
    setPendingDialog(getAvatarDialog());
    handleCloseDrawer();
  };

  return (
    <Box>
      <Drawer
        anchor="left"
        open={state.left}
        onClose={toggleDrawer("left", false)}
        disableRestoreFocus
        slotProps={{
          paper: {
            sx: {
              width: 300,
            },
          },
          transition: {
            onExited: handleDrawerExited,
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
            minHeight: 64,
            px: 2,
          }}
        >
          <Box
            sx={{
              width: "100%",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Box
              sx={{
                flexGrow: 1,
                display: "flex",
                alignItems: "center",
                cursor: "pointer",
              }}
              onClick={() => {
                navigate("/");
                handleCloseDrawer();
              }}
            >
              <Fade triggerOnce>
                <SitemarkIcon />
              </Fade>
            </Box>

            <Fade triggerOnce>
              <IconButton aria-label="بستن منو" onClick={handleCloseDrawer}>
                <Close />
              </IconButton>
            </Fade>
          </Box>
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

            <IconButton onClick={handleShowAvatar}>
              <Avatar
                alt={user?.last_name || "پروفایل"}
                src={
                  profileImage ? `${baseProfileUrl}${profileImage}` : undefined
                }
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
