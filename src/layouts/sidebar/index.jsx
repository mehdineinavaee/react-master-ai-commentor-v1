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
  SettingsRounded,
  InfoRounded,
  HelpOutlineOutlined,
  ExpandLess,
  ExpandMore,
} from "@mui/icons-material";
import OptionsMenu from "./OptionsMenu";
import SitemarkIcon from "../components/SitemarkIcon";

function Sidebar({ state, toggleDrawer }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, currentRole } = useContext(AuthContext);
  const { baseProfileUrl } = useContext(UsersContext);
  const { pages } = useContext(MenuContext);
  const { handleOpenDialog } = useDialogContext();

  const secondaryListItems = [
    {
      id: 1,
      icon: <SettingsRounded fontSize="small" />,
      badge: "",
      title: "تنظیمات",
      path: "settings",
    },
    {
      id: 2,
      icon: <InfoRounded fontSize="small" />,
      badge: "",
      title: "تماس با ما",
      path: "contact",
    },
    {
      id: 3,
      icon: <HelpOutlineOutlined fontSize="small" />,
      badge: "",
      title: "سوال‌های متداول",
      path: "faqs",
    },
  ];

  const handlePath = (path) => {
    navigate(path);
  };

  const handleOpenProfile = () => {
    handleOpenDialog("lg", "", <ShowAvatar user={user} />);
  };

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

          const isSelected = item.path && pathname === `/${item.path}`;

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
                    if (hasChildren) {
                      handleToggle(item.id);
                    } else if (item.path) {
                      navigate(`/${item.path}`);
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

  return (
    <Box>
      {["left"].map((anchor) => (
        <React.Fragment key={anchor}>
          <Drawer
            anchor={anchor}
            open={state[anchor]}
            onClose={toggleDrawer(anchor, false)}
            slotProps={{
              paper: {
                sx: {
                  width: anchor === "top" || anchor === "bottom" ? "auto" : 300,
                },
              },
            }}
          >
            <ListItem disablePadding>
              <ListItemButton>
                <ListItemText onClick={() => handlePath("/")}>
                  <Fade triggerOnce={true}>
                    <SitemarkIcon width={100} />
                  </Fade>
                </ListItemText>
                <ListItemIcon sx={{ minWidth: 0 }}>
                  <Fade triggerOnce={true}>
                    <IconButton onClick={toggleDrawer(anchor, false)}>
                      <Close />
                    </IconButton>
                  </Fade>
                </ListItemIcon>
              </ListItemButton>
            </ListItem>
            <Divider />
            <Stack sx={{ flexGrow: 1, p: 1, justifyContent: "space-between" }}>
              <List dense>
                <SidebarMenuItems
                  items={pages}
                  navigate={navigate}
                  closeDrawer={toggleDrawer(anchor, false)}
                  pathname={location.pathname}
                />
              </List>
              <List dense>
                {secondaryListItems.map((item) => {
                  // if (item.path === "settings" && !secondarySettingsItem)
                  //   return null;

                  return (
                    <ListItem
                      key={item.id}
                      disablePadding
                      sx={{ display: "block" }}
                    >
                      <ListItemButton
                        selected={location.pathname === `/${item.path}`}
                        onClick={() => {
                          navigate(`/${item.path}`);
                          toggleDrawer(anchor, false)();
                        }}
                      >
                        <ListItemIcon>{item.icon}</ListItemIcon>
                        <ListItemText primary={item.title} />
                      </ListItemButton>
                    </ListItem>
                  );
                })}
              </List>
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
                <IconButton onClick={handleOpenProfile}>
                  <Avatar
                    alt={user?.last_name}
                    src={baseProfileUrl + user?.profile}
                    sx={{ width: 56, height: 56 }}
                  />
                </IconButton>
                <Box sx={{ mr: "auto" }}>
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: 500, lineHeight: "16px" }}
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
        </React.Fragment>
      ))}
    </Box>
  );
}

export default Sidebar;
