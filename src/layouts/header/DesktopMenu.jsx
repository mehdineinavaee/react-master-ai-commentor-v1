import React from "react";
import {
  Box,
  Menu,
  MenuItem,
  ListItemIcon,
  Typography,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import KeyboardArrowDownOutlinedIcon from "@mui/icons-material/KeyboardArrowDownOutlined";
import KeyboardArrowUpOutlinedIcon from "@mui/icons-material/KeyboardArrowUpOutlined";
import { tokens } from "../../theme";

export default function DesktopMenu({ items, navigate }) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [activeMenu, setActiveMenu] = React.useState(null);
    const theme = useTheme();
    const mode = theme.palette.mode;
    const colors = tokens(mode);

  const handleOpen = (event, item) => {
    setAnchorEl(event.currentTarget);
    setActiveMenu(item.id);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setActiveMenu(null);
  };

  const handleNavigate = (path) => {
    handleClose();
    navigate(`/${path}`);
  };

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
      {items.map((item) => {
        const hasChildren = item.children?.length > 0;

        if (!hasChildren) {
          return (
            <Typography
              key={item.id}
              onClick={() => handleNavigate(item.path)}
              sx={{
                cursor: "pointer",
                px: 1.5,
                py: 1,
                borderRadius: 2,
                fontSize: "0.9rem",
                fontWeight: 500,
                color: "text.primary",
                transition: "all 0.2s ease",

                "&:hover": {
                  color: "secondary.main",
                  backgroundColor: mode === "light" ? colors.primary[900] : colors.secondary[100],
                },
              }}
            >
              {item.title}
            </Typography>
          );
        }

        return (
          <React.Fragment key={item.id}>
            <Box
              component="button"
              onClick={(event) => handleOpen(event, item)}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.3,
                border: "none",
                background: "transparent",
                fontFamily: "shabnam, sans-serif",
                fontSize: "0.9rem",
                fontWeight: 500,
                color: "text.primary",
                cursor: "pointer",
                px: 1.5,
                py: 1,
                borderRadius: 2,
                transition: "all 0.2s ease",

                "&:hover": {
                  color: "secondary.main",
                  backgroundColor: mode === "light" ? colors.primary[900] : colors.secondary[100],
                },

                "&:focus-visible": {
                  outline: "2px solid",
                  outlineColor: "secondary.main",
                  outlineOffset: "2px",
                },
              }}
            >
              {item.title}

              {activeMenu === item.id ? (
                <KeyboardArrowUpOutlinedIcon sx={{ fontSize: 19 }} />
              ) : (
                <KeyboardArrowDownOutlinedIcon sx={{ fontSize: 19 }} />
              )}
            </Box>

            <Menu
              anchorEl={anchorEl}
              open={activeMenu === item.id}
              onClose={handleClose}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "right",
              }}
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
            >
              {item.children.map((child) => (
                <MenuItem
                  key={child.id}
                  onClick={() => handleNavigate(child.path)}
                  sx={{
                    direction: "ltr",
                    minWidth: 200,
                  }}
                >
                  {child.icon && <ListItemIcon>{child.icon}</ListItemIcon>}

                  <Box
                    component="span"
                    sx={{
                      textAlign: "left",
                      width: "100%",
                    }}
                  >
                    {child.title}
                  </Box>
                </MenuItem>
              ))}
            </Menu>
          </React.Fragment>
        );
      })}
    </Box>
  );
}
