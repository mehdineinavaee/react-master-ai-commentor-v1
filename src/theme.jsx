import { createContext, useState, useMemo, useContext } from "react";
import { createTheme } from "@mui/material/styles";

// colour design tokens
export const tokens = (mode) => ({
  ...(mode === "dark"
    ? {
        black: "#000",
        white: "#fff",
        grey: {
          100: "#e0e0e0",
          200: "#c2c2c2",
          300: "#a3a3a3",
          400: "#858585",
          500: "#666666",
          600: "#525252",
          700: "#3d3d3d",
          800: "#292929",
          900: "#141414",
        },
        primary: {
          100: "#D9E1EB",
          200: "#B3C2D6",
          300: "#8DA3C1",
          400: "#6685AB",
          500: "#0B1F3A",
          600: "#091A32",
          700: "#07152A",
          800: "#050F21",
          900: "#020810",
        },

        secondary: {
          100: "#CCF8FF",
          200: "#99F0FA",
          300: "#66E5F2",
          400: "#33D9E9",
          500: "#00B8D9",
          600: "#0093AE",
          700: "#006E83",
          800: "#004A58",
          900: "#00252C",
        },
      }
    : {
        black: "#000",
        white: "#fff",
        grey: {
          100: "#141414",
          200: "#292929",
          300: "#3d3d3d",
          400: "#525252",
          500: "#666666",
          600: "#858585",
          700: "#a3a3a3",
          800: "#c2c2c2",
          900: "#e0e0e0",
        },
        primary: {
          100: "#020810",
          200: "#050F21",
          300: "#07152A",
          400: "#091A32",
          500: "#0B1F3A",
          600: "#6685AB",
          700: "#8DA3C1",
          800: "#B3C2D6",
          900: "#D9E1EB",
        },

        secondary: {
          100: "#00252C",
          200: "#004A58",
          300: "#006E83",
          400: "#0093AE",
          500: "#00B8D9",
          600: "#33D9E9",
          700: "#66E5F2",
          800: "#99F0FA",
          900: "#CCF8FF",
        },
      }),
});

// mui theme settings
export const themeSettings = (mode) => {
  const colors = tokens(mode);

  return {
    direction: "rtl",
    palette: {
      mode: mode,
      ...(mode === "dark"
        ? {
            text: {
              primary: colors.white,
              secondary: colors.grey[300],
            },
            primary: {
              main: colors.secondary[500],
            },
            secondary: {
              main: colors.primary[500],
            },
            neutral: {
              dark: colors.grey[700],
              main: colors.grey[500],
              light: colors.grey[100],
            },
            background: {
              default: "hsl(210, 100%, 16%)",
              gradient:
                "radial-gradient(ellipse 80% 50% at 50% -20%, hsl(210, 100%, 16%), transparent)",
            },
          }
        : {
            text: {
              primary: colors.black,
              secondary: colors.grey[700],
            },
            primary: {
              main: colors.primary[500],
            },
            secondary: {
              main: colors.secondary[500],
            },
            neutral: {
              dark: colors.grey[700],
              main: colors.grey[500],
              light: colors.grey[100],
            },
            background: {
              default: "hsl(210, 100%, 90%)",
              gradient:
                "radial-gradient(ellipse 80% 50% at 50% -20%, hsl(210, 100%, 90%), transparent)",
            },
          }),
    },
    typography: {
      fontFamily: ["shabnam", "sans-serif"].join(","),
      fontSize: 14,
      h1: {
        fontFamily: ["shabnam", "sans-serif"].join(","),
        fontSize: 40,
      },
      h2: {
        fontFamily: ["shabnam", "sans-serif"].join(","),
        fontSize: 32,
      },
      h3: {
        fontFamily: ["shabnam", "sans-serif"].join(","),
        fontSize: 24,
      },
      h4: {
        fontFamily: ["shabnam", "sans-serif"].join(","),
        fontSize: 20,
      },
      h5: {
        fontFamily: ["shabnam", "sans-serif"].join(","),
        fontSize: 18,
      },
      h6: {
        fontFamily: ["shabnam", "sans-serif"].join(","),
        fontSize: 16,
      },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: {
            backgroundColor: mode === "dark" ? "#05080D" : "#FFFFFF",
          },

          body: {
            backgroundColor: mode === "dark" ? "#05080D" : "#FFFFFF",
            backgroundImage:
              mode === "dark"
                ? "radial-gradient(ellipse 80% 50% at 50% -20%, hsl(210, 100%, 16%), transparent)"
                : "radial-gradient(ellipse 80% 50% at 50% -20%, hsl(210, 100%, 90%), transparent)",
            backgroundRepeat: "no-repeat",
            backgroundAttachment: "fixed",
            minHeight: "100vh",
          },

          "#root": {
            minHeight: "100vh",
          },
        },
      },
      // ---------- Buttons -------------
      MuiButton: {
        styleOverrides: {
          root: ({ ownerState, theme }) => {
            const isDark = theme.palette.mode === "dark";
            const containedColor = isDark
              ? colors.secondary[500]
              : colors.primary[500];
            const outlinedColor = isDark
              ? colors.secondary[500]
              : colors.primary[500];

            if (ownerState.variant === "contained") {
              return {
                backgroundColor: containedColor,
                color: colors.white,
              };
            }

            if (ownerState.variant === "outlined") {
              return {
                border: `1px solid ${outlinedColor}`,
                color: outlinedColor,
                backgroundColor: "transparent",
              };
            }

            return {};
          },
        },
      },

      // ---------- LANGUAGE MENU -------------
      MuiIconButton: {
        styleOverrides: {
          root: {
            color: mode === "light" ? colors.black : colors.white,
            "&:hover": {
              backgroundColor: "transparent",
            },
          },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            minWidth: 220,
            marginTop: 8,
            padding: "6px",
            borderRadius: 14,

            background:
              mode === "dark"
                ? "linear-gradient(145deg, #102B4A 0%, #0B1F3A 100%)"
                : "linear-gradient(145deg, #FFFFFF 0%, #F3F8FC 100%)",

            border:
              mode === "dark"
                ? "1px solid rgba(0, 184, 217, 0.20)"
                : "1px solid rgba(11, 31, 58, 0.10)",

            boxShadow:
              mode === "dark"
                ? "0 10px 30px rgba(0, 0, 0, 0.45), 0 0 20px rgba(0, 184, 217, 0.06)"
                : "0 10px 30px rgba(11, 31, 58, 0.12)",

            backdropFilter: "blur(10px)",

            "& .MuiMenu-list": {
              padding: 0,
            },
          },
        },
      },
      MuiMenuItem: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            minHeight: 42,
            padding: "8px 12px",
            fontFamily: "shabnam, sans-serif",
            color: mode === "dark" ? colors.white : colors.black,

            transition: "all 0.2s ease",

            "&:hover": {
              backgroundColor:
                mode === "dark"
                  ? "rgba(0, 184, 217, 0.14)"
                  : "rgba(11, 31, 58, 0.06)",

              color:
                mode === "dark" ? colors.secondary[500] : colors.primary[500],

              transform: "translateX(-2px)",
            },

            "&:hover .MuiListItemIcon-root": {
              color:
                mode === "dark" ? colors.secondary[500] : colors.primary[500],
            },

            "&.Mui-disabled": {
              opacity: 0.5,
              pointerEvents: "none",
            },
          },
        },
      },

      // ---------- SIDEBAR MENU -------------
      MuiDrawer: {
        styleOverrides: {
          paper: {
            width: 300,
            borderTopRightRadius: 16,
            borderBottomRightRadius: 16,
            borderTopLeftRadius: 0,
            borderBottomLeftRadius: 0,
            backgroundColor: mode === "light" ? "#fff" : colors.primary[800],
            boxShadow:
              mode === "light"
                ? "2px 0px 8px rgba(0, 0, 0, 0.1)"
                : "2px 0px 8px rgba(0, 0, 0, 0.6)",
          },
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            paddingLeft: 12,
            paddingRight: 12,
            marginBottom: 4,
            transition: "all 0.2s ease",
            "&:hover": {
              backgroundColor: "hsla(220, 20%, 88%, 0.3)",
            },
            "&.Mui-selected": {
              backgroundColor: "hsla(220, 20%, 88%, 0.3)",
              "&:hover": {
                backgroundColor: "hsla(220, 20%, 88%, 0.3)",
              },
            },
          },
        },
      },
      MuiListItemIcon: {
        styleOverrides: {
          root: {
            minWidth: 36,
            color: mode === "light" ? colors.black : colors.white,
          },
        },
      },
      MuiListItemText: {
        styleOverrides: {
          primary: {
            fontWeight: 500,
            fontSize: "0.95rem",
          },
        },
      },
    },
  };
};

// context for colour mode
export const ColorModeContext = createContext({
  toggleColorMode: () => {},
});

export const useMode = () => {
  const PREFERENCE_COOKIE_NAME = "theme-preference";
  const themePreference = window.localStorage.getItem(PREFERENCE_COOKIE_NAME);
  const [mode, setMode] = useState(themePreference || "light");

  const colorMode = useMemo(
    () => ({
      toggleColorMode: () => {
        setMode((prev) => (prev === "light" ? "dark" : "light"));
        if (typeof window !== "undefined") {
          window.localStorage.setItem(
            PREFERENCE_COOKIE_NAME,
            mode === "light" ? "dark" : "light",
          );
        }
      },
    }),
    [mode],
  );

  const theme = useMemo(() => createTheme(themeSettings(mode)), [mode]);

  return [theme, colorMode];
};
