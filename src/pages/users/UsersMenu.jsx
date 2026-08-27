import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { tokens } from "../../theme";
import { useDialogContext } from "../../context/DialogContext";
import {
  Box,
  IconButton,
  useTheme,
  Menu,
  MenuItem,
  Tooltip,
  ListItemIcon,
  Divider,
} from "@mui/material";
import { MoreVert, Info, Settings } from "@mui/icons-material";
import UserSettings from "./UserSettings";

const UsersMenu = (props) => {
  const navigate = useNavigate();
  const theme = useTheme();
  const mode = theme.palette.mode;
  const colors = tokens(mode);
  const { handleOpenDialog } = useDialogContext();

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <React.Fragment>
      <Box sx={{ display: "flex", alignItems: "center", textAlign: "center" }}>
        <Tooltip title="تنظیمات">
          <IconButton
            onClick={handleClick}
            size="small"
            sx={{ ml: 2 }}
            aria-controls={open ? "users-settings-menu" : undefined}
            aria-haspopup="true"
            aria-expanded={open ? "true" : undefined}
          >
            <MoreVert
              sx={{ color: mode === "light" ? colors.black : colors.white }}
            />
          </IconButton>
        </Tooltip>
      </Box>
      <Menu
        anchorEl={anchorEl}
        id="users-settings-menu"
        open={open}
        onClose={handleClose}
        onClick={handleClose}
        PaperProps={{
          elevation: 0,
          sx: {
            overflow: "visible",
            filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
            mt: 1.5,
            "&::before": {
              content: '""',
              display: "block",
              position: "absolute",
              top: 0,
              right: 14,
              width: 10,
              height: 10,
              bgcolor: "background.paper",
              transform: "translateY(-50%) rotate(45deg)",
              zIndex: 0,
            },
          },
        }}
        transformOrigin={{
          horizontal: "left",
          vertical: "top",
        }}
        anchorOrigin={{
          horizontal: "left",
          vertical: "bottom",
        }}
      >
        <MenuItem onClick={() => navigate(`/admin/users/${props?.user?.id}`)}>
          <ListItemIcon>
            <Info
              fontSize="medium"
              sx={{
                color:
                  theme.palette.mode === "light"
                    ? colors.primary[500]
                    : colors.secondary[500],
              }}
            />
          </ListItemIcon>
          مشخصات کاربری
        </MenuItem>
        <Divider />
        <MenuItem
          onClick={() =>
            handleOpenDialog(
              "md", // xs sm md lg xl
              "تنظیمات کاربری",
              <UserSettings user={props?.user} />
            )
          }
        >
          <ListItemIcon>
            <Settings
              fontSize="medium"
              sx={{
                color:
                  theme.palette.mode === "light"
                    ? colors.primary[500]
                    : colors.secondary[500],
              }}
            />
          </ListItemIcon>
          تنظیمات کاربری
        </MenuItem>
      </Menu>
    </React.Fragment>
  );
};

export default UsersMenu;
