import { colors } from "./colors";

export const tokens = (mode) => {
  const isLight = mode === "light";

  return {
    // ==========================================
    // BRAND COLORS
    // ==========================================

    primary: colors.primary,

    secondary: colors.secondary,

    // ==========================================
    // GREY
    // ==========================================

    grey: colors.grey,

    black: colors.black,
    white: colors.white,

    // ==========================================
    // BACKGROUND
    // ==========================================

    background: {
      default: isLight ? "#F8FBFF" : "#061526",

      paper: isLight ? "#FFFFFF" : "#102B4A",

      subtle: isLight ? "#EAF3FC" : "#071A2E",
    },

    // ==========================================
    // SURFACE
    // ==========================================

    surface: {
      main: isLight ? "#FFFFFF" : "#0B1F3A",

      elevated: isLight ? "#F3F8FC" : "#102B4A",

      muted: isLight ? "#EAF3FC" : "#0A2947",
    },

    // ==========================================
    // BORDER
    // ==========================================

    border: {
      subtle: isLight ? "rgba(11, 31, 58, 0.10)" : "rgba(255, 255, 255, 0.08)",

      default: isLight ? "rgba(11, 31, 58, 0.14)" : "rgba(255, 255, 255, 0.14)",

      strong: isLight ? "rgba(11, 31, 58, 0.20)" : "rgba(255, 255, 255, 0.20)",
    },

    // ==========================================
    // OVERLAY
    // ==========================================

    overlay: {
      light: isLight ? "rgba(11, 31, 58, 0.06)" : "rgba(255, 255, 255, 0.06)",

      medium: isLight ? "rgba(11, 31, 58, 0.10)" : "rgba(255, 255, 255, 0.10)",

      strong: isLight ? "rgba(11, 31, 58, 0.14)" : "rgba(255, 255, 255, 0.14)",
    },

    // ==========================================
    // GRADIENT
    // ==========================================

    gradient: {
      page: isLight
        ? `
          linear-gradient(
            135deg,
            #F8FBFF 0%,
            #EAF3FC 50%,
            #FFF7F2 100%
          )
        `
        : `
          linear-gradient(
            135deg,
            #061526 0%,
            #0A2947 50%,
            #071A2E 100%
          )
        `,

      drawer: isLight
        ? `
          radial-gradient(
            circle at 10% 10%,
            rgba(10, 102, 194, 0.10) 0%,
            transparent 35%
          ),
          radial-gradient(
            circle at 90% 90%,
            rgba(229, 86, 4, 0.08) 0%,
            transparent 35%
          ),
          linear-gradient(
            135deg,
            #F8FBFF 0%,
            #EAF3FC 50%,
            #FFF7F2 100%
          )
        `
        : `
          radial-gradient(
            circle at 10% 10%,
            rgba(10, 102, 194, 0.22) 0%,
            transparent 40%
          ),
          radial-gradient(
            circle at 90% 90%,
            rgba(229, 86, 4, 0.12) 0%,
            transparent 40%
          ),
          linear-gradient(
            135deg,
            #061526 0%,
            #0A2947 50%,
            #071A2E 100%
          )
        `,

      menu: isLight
        ? `
          linear-gradient(
            145deg,
            #FFFFFF 0%,
            #F3F8FC 100%
          )
        `
        : `
          linear-gradient(
            145deg,
            #102B4A 0%,
            #0B1F3A 100%
          )
        `,
    },

    // ==========================================
    // SHADOW
    // ==========================================

    shadow: {
      sm: isLight
        ? "0 2px 8px rgba(0, 0, 0, 0.10)"
        : "0 2px 8px rgba(0, 0, 0, 0.30)",

      md: isLight
        ? "0 10px 30px rgba(11, 31, 58, 0.12)"
        : "0 10px 30px rgba(0, 0, 0, 0.45)",

      drawer: isLight
        ? "2px 0 8px rgba(0, 0, 0, 0.10)"
        : "2px 0 8px rgba(0, 0, 0, 0.60)",
    },

    // ==========================================
    // STATUS
    // ==========================================

    success: {
      main: "#2e7d32",
      light: "#4caf50",
      dark: "#1b5e20",
    },

    warning: {
      main: "#ed6c02",
      light: "#ff9800",
      dark: "#e65100",
    },

    error: {
      main: "#d32f2f",
      light: "#ef5350",
      dark: "#c62828",
    },

    info: {
      main: "#0288d1",
      light: "#03a9f4",
      dark: "#01579b",
    },

    interaction: {
      track: isLight ? "rgba(11, 31, 58, 0.12)" : "rgba(255, 255, 255, 0.12)",

      hover: isLight ? "rgba(11, 31, 58, 0.06)" : "rgba(255, 255, 255, 0.08)",

      active: isLight ? "rgba(11, 31, 58, 0.10)" : "rgba(255, 255, 255, 0.14)",

      focus: isLight ? "rgba(11, 31, 58, 0.14)" : "rgba(255, 255, 255, 0.20)",

      lightBrandBackground: isLight ? colors.primary[300] : "transparent",
      darkBrandBackground: isLight ? "transparent" : colors.secondary[500],
    },
  };
};
