export const components = (mode, palette, tokens) => {
  const isLight = mode === "light";

  return {
    // ==========================================
    // CSS BASELINE
    // ==========================================

    MuiCssBaseline: {
      styleOverrides: {
        html: {
          minHeight: "100%",
          background: tokens.gradient.page,
        },

        body: {
          minHeight: "100vh",

          background: tokens.gradient.page,

          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
          backgroundSize: "cover",
        },

        "#root": {
          minHeight: "100vh",
        },
      },
    },

    // ==========================================
    // BUTTON
    // ==========================================

    MuiButton: {
      styleOverrides: {
        root: ({ ownerState }) => {
          if (ownerState.variant === "contained") {
            return {
              backgroundColor: palette.primary.main,
              color: palette.primary.contrastText,

              "&:hover": {
                backgroundColor: palette.primary.dark,
              },
            };
          }

          if (ownerState.variant === "outlined") {
            return {
              border: `1px solid ${palette.primary.main}`,
              color: palette.primary.main,

              backgroundColor: "transparent",

              "&:hover": {
                borderColor: palette.primary.dark,
                backgroundColor: "transparent",
              },
            };
          }

          return {};
        },
      },
    },

    // ==========================================
    // ICON BUTTON
    // ==========================================

    MuiIconButton: {
      styleOverrides: {
        root: {
          color: palette.text.primary,

          "&:hover": {
            backgroundColor: "transparent",
          },
        },
      },
    },

    // ==========================================
    // MENU
    // ==========================================

    MuiMenu: {
      styleOverrides: {
        paper: {
          minWidth: 220,
          marginTop: 8,
          padding: 6,
          borderRadius: 14,

          background: tokens.gradient.menu,

          border: `1px solid ${tokens.border.subtle}`,

          boxShadow: tokens.shadow.md,

          backdropFilter: "blur(10px)",

          "& .MuiMenu-list": {
            padding: 0,
          },
        },
      },
    },

    // ==========================================
    // MENU ITEM
    // ==========================================

    MuiMenuItem: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          minHeight: 42,
          padding: "8px 12px",

          fontFamily: "shabnam, sans-serif",

          color: palette.text.primary,

          transition: "all 0.2s ease",

          "&:hover": {
            backgroundColor: tokens.overlay.light,

            color: palette.primary.main,

            transform: "translateX(-2px)",
          },

          "&:hover .MuiListItemIcon-root": {
            color: palette.primary.main,
          },

          "&.Mui-disabled": {
            opacity: 0.5,
            pointerEvents: "none",
          },
        },
      },
    },

    // ==========================================
    // DRAWER
    // ==========================================

    MuiDrawer: {
      styleOverrides: {
        paper: {
          width: 300,

          borderTopRightRadius: 16,
          borderBottomRightRadius: 16,

          borderTopLeftRadius: 0,
          borderBottomLeftRadius: 0,

          background: tokens.gradient.drawer,

          boxShadow: tokens.shadow.drawer,
        },
      },
    },

    // ==========================================
    // LIST ITEM BUTTON
    // ==========================================

    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,

          paddingLeft: 12,
          paddingRight: 12,

          marginBottom: 4,

          transition: "all 0.2s ease",

          "&:hover": {
            backgroundColor: tokens.overlay.light,
          },

          "&.Mui-selected": {
            backgroundColor: tokens.overlay.medium,

            "&:hover": {
              backgroundColor: tokens.overlay.strong,
            },
          },
        },
      },
    },

    // ==========================================
    // LIST ITEM ICON
    // ==========================================

    MuiListItemIcon: {
      styleOverrides: {
        root: {
          minWidth: 36,
          color: palette.text.primary,
        },
      },
    },

    // ==========================================
    // LIST ITEM TEXT
    // ==========================================

    MuiListItemText: {
      styleOverrides: {
        primary: {
          fontWeight: 500,
          fontSize: "0.95rem",
        },
      },
    },
  };
};
