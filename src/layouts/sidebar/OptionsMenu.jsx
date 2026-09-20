import * as React from "react";
import { useNavigate } from "react-router-dom";
import { styled } from "@mui/material/styles";
import Divider, { dividerClasses } from "@mui/material/Divider";
import Menu from "@mui/material/Menu";
import MuiMenuItem from "@mui/material/MenuItem";
import { paperClasses } from "@mui/material/Paper";
import { listClasses } from "@mui/material/List";
import ListItemText from "@mui/material/ListItemText";
import ListItemIcon from "@mui/material/ListItemIcon";

import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import MoreVertRoundedIcon from "@mui/icons-material/MoreVertRounded";

import MenuButton from "./MenuButton";
import AuthContext from "../../context/AuthContext";
import MenuContext from "../../context/MenuContext";

const MenuItem = styled(MuiMenuItem)({
  margin: "2px 0",
  minHeight: 36,
  paddingTop: "6px",
  paddingBottom: "6px",
  paddingLeft: "12px",
  paddingRight: "12px",

  "& .MuiListItemText-primary": {
    fontSize: "0.82rem",
    lineHeight: 1.4,
  },

  "& .MuiListItemText-root": {
    marginTop: 0,
    marginBottom: 0,
  },

  "& .MuiListItemIcon-root": {
    minWidth: 34,

    "& svg": {
      fontSize: "1.1rem",
    },
  },
});

// پیدا کردن یک آیتم در تمام سطوح منو
const findMenuItem = (items, id) => {
  for (const item of items || []) {
    if (item.id === id) {
      return item;
    }

    if (item.children?.length) {
      const found = findMenuItem(item.children, id);

      if (found) {
        return found;
      }
    }
  }

  return null;
};

export default function OptionsMenu() {
  const { logout } = React.useContext(AuthContext);
  const { pages } = React.useContext(MenuContext);

  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = React.useState(null);

  const open = Boolean(anchorEl);

  const userAccountMenu = findMenuItem(pages, "user-account");

  const accountItems = userAccountMenu?.children || [];

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <React.Fragment>
      <MenuButton
        aria-label="Open menu"
        onClick={handleClick}
        sx={{
          borderColor: "transparent",
        }}
      >
        <MoreVertRoundedIcon fontSize="small" />
      </MenuButton>

      <Menu
        anchorEl={anchorEl}
        id="menu"
        open={open}
        onClose={handleClose}
        onClick={handleClose}
        transformOrigin={{
          horizontal: "left",
          vertical: "top",
        }}
        anchorOrigin={{
          horizontal: "left",
          vertical: "bottom",
        }}
        sx={{
          [`& .${listClasses.root}`]: {
            padding: "4px",
          },

          [`& .${paperClasses.root}`]: {
            padding: 0,
          },

          [`& .${dividerClasses.root}`]: {
            margin: "4px -4px",
          },
        }}
      >
        {/* Account Menu Items */}
        {accountItems.map((item) => (
          <MenuItem
            key={item.id}
            onClick={() => {
              if (item.path) {
                navigate(item.path);
              }

              handleClose();
            }}
          >
            {item.icon && <ListItemIcon>{item.icon}</ListItemIcon>}

            <ListItemText
              primary={item.title}
              sx={{
                my: 0,
              }}
            />
          </MenuItem>
        ))}

        <Divider />

        {/* Logout */}
        <MenuItem
          onClick={async () => {
            handleClose();
            await logout();
          }}
        >
          <ListItemText
            primary="خروج"
            sx={{
              my: 0,
            }}
          />

          <ListItemIcon>
            <LogoutRoundedIcon fontSize="small" />
          </ListItemIcon>
        </MenuItem>
      </Menu>
    </React.Fragment>
  );
}
