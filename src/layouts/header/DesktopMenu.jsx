import React from "react";
import { Box, Menu, MenuItem, ListItemIcon, Typography } from "@mui/material";

import {
  KeyboardArrowDownOutlined,
  KeyboardArrowUpOutlined,
  KeyboardArrowLeftOutlined,
} from "@mui/icons-material";

export default function DesktopMenu({ items = [], navigate }) {
  /*
   * ============================================================
   * Main Menu State
   * ============================================================
   */

  const [anchorEl, setAnchorEl] = React.useState(null);
  const [activeMenu, setActiveMenu] = React.useState(null);

  /*
   * ============================================================
   * Nested Menu State
   * ============================================================
   *
   * هر گروهی که باز شده، anchor خودش را نگه می‌دارد.
   *
   * مثال:
   *
   * {
   *   instagram: HTMLElement,
   *   automations: HTMLElement
   * }
   */

  const [nestedMenus, setNestedMenus] = React.useState({});

  /*
   * ============================================================
   * Open Main Menu
   * ============================================================
   */

  const handleOpen = (event, item) => {
    setAnchorEl(event.currentTarget);
    setActiveMenu(item.id);

    /*
     * هر بار که یک منوی اصلی باز می‌شود،
     * زیرمنوهای قبلی پاک می‌شوند.
     */
    setNestedMenus({});
  };

  /*
   * ============================================================
   * Close Everything
   * ============================================================
   */

  const handleClose = () => {
    setAnchorEl(null);
    setActiveMenu(null);
    setNestedMenus({});
  };

  /*
   * ============================================================
   * Navigation
   * ============================================================
   */

  const handleNavigate = (path) => {
    if (!path) return;

    handleClose();

    navigate(path);
  };

  /*
   * ============================================================
   * Open Nested Menu
   * ============================================================
   *
   * منوی والد باز باقی می‌ماند.
   */

  const handleNestedOpen = (event, item) => {
    event.stopPropagation();

    const element = event.currentTarget;

    setNestedMenus((prev) => ({
      ...prev,
      [item.id]: element,
    }));
  };

  /*
   * ============================================================
   * Close Nested Menu
   * ============================================================
   */

  const handleNestedClose = (itemId) => {
    setNestedMenus((prev) => {
      const next = { ...prev };

      delete next[itemId];

      return next;
    });
  };

  /*
   * ============================================================
   * Toggle Nested Menu
   * ============================================================
   *
   * اگر باز باشد بسته می‌شود.
   * اگر بسته باشد باز می‌شود.
   */

  const handleNestedToggle = (event, item) => {
    event.stopPropagation();

    const currentAnchor = nestedMenus[item.id];

    if (currentAnchor) {
      handleNestedClose(item.id);
      return;
    }

    handleNestedOpen(event, item);
  };

  /*
   * ============================================================
   * Render Children
   * ============================================================
   */

  const renderChildren = (children = []) => {
    return children.map((child) => {
      const hasChildren = child.children?.length > 0;

      /*
       * ========================================================
       * Nested Group
       * ========================================================
       */

      if (hasChildren) {
        const nestedAnchor = nestedMenus[child.id];
        const nestedOpen = Boolean(nestedAnchor);

        return (
          <React.Fragment key={child.id}>
            <MenuItem
              onClick={(event) => handleNestedToggle(event, child)}
              sx={{
                /*
                 * Menu positioning = LTR
                 * Content = RTL
                 */
                direction: "ltr",

                minWidth: 220,

                display: "flex",
                alignItems: "center",

                gap: 1,

                fontFamily: "shabnam, sans-serif",
                fontSize: "0.875rem",

                whiteSpace: "nowrap",
              }}
            >
              {/*
               * آیکن سمت راست/چپ بر اساس LTR
               */}
              {child.icon && (
                <ListItemIcon
                  sx={{
                    minWidth: 32,
                    color: "inherit",

                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  {child.icon}
                </ListItemIcon>
              )}

              {/*
               * متن فارسی
               */}
              <Box
                component="span"
                sx={{
                  flex: 1,

                  direction: "rtl",

                  textAlign: "left",

                  fontFamily: "shabnam, sans-serif",
                }}
              >
                {child.title}
              </Box>

              {/*
               * چون Menu جهت LTR است،
               * فلش سمت چپ قرار می‌گیرد.
               */}
              <KeyboardArrowLeftOutlined
                sx={{
                  fontSize: 18,
                  color: nestedOpen ? "primary.main" : "text.secondary",
                }}
              />
            </MenuItem>

            {/*
             * ==================================================
             * Second Level Menu
             * ==================================================
             */}

            <Menu
              anchorEl={nestedAnchor}
              open={nestedOpen}
              onClose={() => handleNestedClose(child.id)}
              disableAutoFocusItem
              anchorOrigin={{
                vertical: "top",
                horizontal: "left",
              }}
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              slotProps={{
                paper: {
                  sx: {
                    direction: "ltr",
                    minWidth: 220,
                    borderRadius: 2,

                    mr: -1.3,
                  },
                },
              }}
            >
              {renderChildren(child.children)}
            </Menu>
          </React.Fragment>
        );
      }

      /*
       * ========================================================
       * Normal Page
       * ========================================================
       */

      return (
        <MenuItem
          key={child.id}
          onClick={() => handleNavigate(child.path)}
          sx={{
            /*
             * خود Menu از LTR استفاده می‌کند
             * تا positioning صحیح باشد.
             */
            direction: "ltr",

            minWidth: 220,

            display: "flex",
            alignItems: "center",

            gap: 1,

            whiteSpace: "nowrap",
          }}
        >
          {child.icon && (
            <ListItemIcon
              sx={{
                minWidth: 32,
                color: "inherit",

                display: "flex",
                justifyContent: "center",
              }}
            >
              {child.icon}
            </ListItemIcon>
          )}

          <Box
            component="span"
            sx={{
              /*
               * محتوای فارسی RTL
               */
              direction: "rtl",

              textAlign: "left",

              width: "100%",

              fontFamily: "shabnam, sans-serif",
              fontSize: "0.875rem",
            }}
          >
            {child.title}
          </Box>
        </MenuItem>
      );
    });
  };

  /*
   * ============================================================
   * Main Desktop Menu
   * ============================================================
   */

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",

        gap: 0.5,

        minWidth: 0,

        overflow: "hidden",
      }}
    >
      {items.map((item) => {
        const hasChildren = item.children?.length > 0;
        const isActive = activeMenu === item.id;

        /*
         * ========================================================
         * Main Page
         * ========================================================
         *
         * بدون آیکن
         */

        if (!hasChildren) {
          return (
            <Typography
              key={item.id}
              onClick={() => handleNavigate(item.path)}
              sx={(theme) => ({
                cursor: "pointer",

                px: 1.5,
                py: 1,

                borderRadius: 2,

                fontSize: "0.9rem",
                fontWeight: 500,

                color: "text.primary",

                whiteSpace: "nowrap",

                flexShrink: 0,

                transition: "all 0.2s ease",

                "&:hover": {
                  color: "primary.main",

                  backgroundColor: theme.interaction.hover,
                },

                "&:focus-visible": {
                  outline: "2px solid",

                  outlineColor: "secondary.main",

                  outlineOffset: "2px",
                },
              })}
            >
              {item.title}
            </Typography>
          );
        }

        /*
         * ========================================================
         * Main Group
         * ========================================================
         *
         * بدون آیکن
         */

        return (
          <React.Fragment key={item.id}>
            <Box
              component="button"
              type="button"
              onClick={(event) => handleOpen(event, item)}
              sx={(theme) => ({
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

                whiteSpace: "nowrap",

                flexShrink: 0,

                transition: "all 0.2s ease",

                "&:hover": {
                  color: "primary.main",

                  backgroundColor: theme.interaction.hover,
                },

                "&:focus-visible": {
                  outline: "2px solid",

                  outlineColor: "secondary.main",

                  outlineOffset: "2px",
                },
              })}
            >
              {item.title}

              {isActive ? (
                <KeyboardArrowUpOutlined
                  sx={{
                    fontSize: 19,
                  }}
                />
              ) : (
                <KeyboardArrowDownOutlined
                  sx={{
                    fontSize: 19,
                  }}
                />
              )}
            </Box>

            {/*
             * ==================================================
             * Main Dropdown
             * ==================================================
             *
             * LTR برای positioning
             * RTL برای محتوای داخلی
             */}

            <Menu
              anchorEl={anchorEl}
              open={isActive}
              onClose={handleClose}
              disableAutoFocusItem
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "right",
              }}
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              slotProps={{
                paper: {
                  sx: {
                    direction: "ltr",

                    minWidth: 220,

                    borderRadius: 2,
                  },
                },
              }}
            >
              {renderChildren(item.children)}
            </Menu>
          </React.Fragment>
        );
      })}
    </Box>
  );
}
