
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
  items = [],
  navigate,
  closeDrawer,
  pathname,
  level = 0,
}) {
  const [openItems, setOpenItems] = useState({});

  const handleToggle = (id) => {
    setOpenItems((previous) => ({
      ...previous,
      [id]: !previous[id],
    }));
  };

  return (
    <List disablePadding>
      {items
        .filter((item) => item.id !== "user-account")
        .map((item) => {
          const hasChildren = item.children?.length > 0;
          const isOpen = Boolean(openItems[item.id]);
          const isSelected =
            Boolean(item.path) && pathname === item.path;

          return (
            <React.Fragment key={item.id}>
              <ListItem disablePadding sx={{ display: "block" }}>
                <ListItemButton
                  selected={isSelected}
                  onClick={() => {
                    if (hasChildren) {
                      handleToggle(item.id);
                      return;
                    }

                    if (item.path) {
                      navigate(item.path);
                      closeDrawer();
                    }
                  }}
                  sx={{
                    pl: 1.5 + level * 1.5,
                    pr: 1,
                    py: 0.4,
                    minHeight: 36,
                    ...(hasChildren &&
                      isOpen && {
                        backgroundColor: "action.selected",
                      }),
                    "& .MuiListItemText-primary": {
                      fontSize: level > 0 ? "0.78rem" : "0.82rem",
                      lineHeight: 1.4,
                      color:
                        level > 0 ? "text.secondary" : "text.primary",
                    },
                    "& .MuiListItemIcon-root": {
                      minWidth: 34,
                      color: "inherit",
                      "& svg": {
                        fontSize: level > 0 ? "1rem" : "1.1rem",
                      },
                    },
                    "& .MuiSvgIcon-root": {
                      fontSize: level > 0 ? "1rem" : "1.15rem",
                    },
                  }}
                >
                  {item.icon && (
                    <ListItemIcon>{item.icon}</ListItemIcon>
                  )}

                  <ListItemText
                    primary={item.title}
                    sx={{ my: 0 }}
                  />

                  {hasChildren &&
                    (isOpen ? <ExpandLess /> : <ExpandMore />)}
                </ListItemButton>
              </ListItem>

              {hasChildren && (
                <Collapse
                  in={isOpen}
                  timeout="auto"
                  unmountOnExit
                >
                  <Box
                    sx={{
                      ml: 1.5,
                      pl: 0.5,
                      borderLeft: "2px solid",
                      borderColor: "menu.subMenuBorder",
                      backgroundColor: "action.hover",
                      borderRadius: "0 0 0 6px",
                      "& .MuiListItemButton-root": {
                        minHeight: 34,
                      },
                    }}
                  >
                    <SidebarMenuItems
                      items={item.children}
                      navigate={navigate}
                      closeDrawer={closeDrawer}
                      pathname={pathname}
                      level={level + 1}
                    />
                  </Box>
                </Collapse>
              )}
            </React.Fragment>
          );
        })}
    </List>
  );
}

export default function Sidebar({ state, toggleDrawer }) {
  const navigate = useNavigate();
  const location = useLocation();

  const { user, currentRole } = useContext(AuthContext);
  const { baseProfileUrl } = useContext(UsersContext);
  const { mobilePages = [] } = useContext(MenuContext);

  const { handleOpenDialog, getAvatarDialog } = useDialogContext();

  const [pendingDialog, setPendingDialog] = useState(null);

  const profileImage = user?.profile?.image?.trim();

  const handleCloseDrawer = () => {
    toggleDrawer("left", false)();
  };

  const handleDrawerExited = () => {
    if (!pendingDialog) return;

    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }

    handleOpenDialog(pendingDialog);
    setPendingDialog(null);
  };

  const handleShowAvatar = () => {
    setPendingDialog(getAvatarDialog());
    handleCloseDrawer();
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

  return (
    <Drawer
      anchor="left"
      open={Boolean(state.left)}
      onClose={toggleDrawer("left", false)}
      disableRestoreFocus
      slotProps={{
        paper: {
          sx: {
            width: 300,
            maxWidth: "85vw",
          },
        },
        transition: {
          onExited: handleDrawerExited,
        },
      }}
    >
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
            role="button"
            tabIndex={0}
            onClick={() => {
              navigate("/");
              handleCloseDrawer();
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                navigate("/");
                handleCloseDrawer();
              }
            }}
            sx={{
              flexGrow: 1,
              display: "flex",
              alignItems: "center",
              cursor: "pointer",
            }}
          >
            <Fade triggerOnce>
              <SitemarkIcon />
            </Fade>
          </Box>

          <Fade triggerOnce>
            <IconButton
              aria-label="بستن منو"
              onClick={handleCloseDrawer}
            >
              <Close />
            </IconButton>
          </Fade>
        </Box>
      </ListItem>

      <Divider />

      <Stack
        sx={{
          flexGrow: 1,
          p: 1,
          justifyContent: "space-between",
        }}
      >
        <List dense>
          <SidebarMenuItems
            items={mobilePages}
            navigate={navigate}
            closeDrawer={handleCloseDrawer}
            pathname={location.pathname}
          />
        </List>

        {!user && (
          <List dense>
            {secondaryListItems.map((item) => (
              <ListItem
                key={item.id}
                disablePadding
                sx={{ display: "block" }}
              >
                <ListItemButton
                  selected={location.pathname === item.path}
                  onClick={() => {
                    navigate(item.path);
                    handleCloseDrawer();
                  }}
                  sx={{
                    py: 0.4,
                    px: 1.5,
                    minHeight: 36,
                    "& .MuiListItemText-primary": {
                      fontSize: "0.82rem",
                      lineHeight: 1.4,
                    },
                    "& .MuiListItemIcon-root": {
                      minWidth: 34,
                    },
                  }}
                >
                  <ListItemIcon>{item.icon}</ListItemIcon>
                  <ListItemText
                    primary={item.title}
                    sx={{ my: 0 }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        )}
      </Stack>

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
          <IconButton
            aria-label="نمایش تصویر پروفایل"
            onClick={handleShowAvatar}
          >
            <Avatar
              alt={user?.last_name || "پروفایل"}
              src={
                profileImage
                  ? `${baseProfileUrl}${profileImage}`
                  : undefined
              }
              sx={{ width: 56, height: 56 }}
            />
          </IconButton>

          <Box sx={{ mr: "auto", minWidth: 0 }}>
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
              sx={{ color: "text.secondary" }}
            >
              {currentRole?.role_name}
            </Typography>
          </Box>

          <OptionsMenu />
        </Stack>
      )}
    </Drawer>
  );
}
