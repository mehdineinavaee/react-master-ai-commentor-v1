export const palette = (mode, tokens) => {
  const isLight = mode === "light";

  return {
    mode,

    // ==========================================
    // PRIMARY
    // ==========================================

    primary: {
      main: isLight ? tokens.primary[500] : tokens.secondary[500],
      light: isLight ? tokens.primary[600] : tokens.secondary[600],
      dark: isLight ? tokens.primary[400] : tokens.secondary[400],
      contrastText: tokens.white,
    },

    // ==========================================
    // SECONDARY
    // ==========================================

    secondary: {
      main: isLight ? tokens.secondary[500] : tokens.primary[500],
      light: isLight ? tokens.secondary[600] : tokens.primary[600],
      dark: isLight ? tokens.secondary[400] : tokens.primary[400],
      contrastText: tokens.white,
    },

    // ==========================================
    // BRAND
    // ==========================================

    brand: {
      enamad: tokens.brand.enamad,
      behpardakht: tokens.brand.behpardakht,
    },

    // ==========================================
    // TEXT
    // ==========================================

    text: {
      primary: isLight ? tokens.black : tokens.white,
      secondary: isLight ? tokens.grey[700] : tokens.grey[300],
    },

    // ==========================================
    // BACKGROUND
    // ==========================================

    background: {
      default: tokens.background.default,
      paper: tokens.background.paper,
    },

    // ==========================================
    // DIVIDER
    // ==========================================

    divider: tokens.border.default,

    // ==========================================
    // MENU
    // ==========================================

    menu: {
      subMenuBorder: isLight ? tokens.primary[300] : tokens.secondary[700],
    },

    // ==========================================
    // NEUTRAL
    // ==========================================

    neutral: {
      dark: tokens.grey[700],
      main: tokens.grey[500],
      light: tokens.grey[100],
    },

    // ==========================================
    // STATUS
    // ==========================================

    success: {
      main: tokens.success.main,
      light: tokens.success.light,
      dark: tokens.success.dark,
      contrastText: tokens.white,
    },

    warning: {
      main: tokens.warning.main,
      light: tokens.warning.light,
      dark: tokens.warning.dark,
      contrastText: tokens.white,
    },

    error: {
      main: tokens.error.main,
      light: tokens.error.light,
      dark: tokens.error.dark,
      contrastText: tokens.white,
    },

    info: {
      main: tokens.info.main,
      light: tokens.info.light,
      dark: tokens.info.dark,
      contrastText: tokens.white,
    },
  };
};
