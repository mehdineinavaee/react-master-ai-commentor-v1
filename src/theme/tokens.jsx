import { colors } from "./colors";

export const tokens = (mode) => {
  const isLight = mode === "light";
  const semantic = isLight ? colors.semantic.light : colors.semantic.dark;

  const modeKey = isLight ? "light" : "dark";

  return {
    // ==========================================
    // BASE
    // ==========================================

    black: colors.black,
    white: colors.white,

    // ==========================================
    // BRAND COLORS
    // ==========================================

    primary: colors.primary,
    secondary: colors.secondary,

    brand: {
      enamad: colors.brand.enamad[modeKey],
      behpardakht: colors.brand.behpardakht[modeKey],
    },

    // ==========================================
    // GREY
    // ==========================================

    grey: colors.grey,

    // ==========================================
    // BACKGROUND
    // ==========================================

    background: colors.background[modeKey],

    // ==========================================
    // SURFACE
    // ==========================================

    surface: colors.surface[modeKey],

    // ==========================================
    // BORDER
    // ==========================================

    border: semantic.border,

    // ==========================================
    // OVERLAY
    // ==========================================

    overlay: semantic.overlay,

    // ==========================================
    // INTERACTION
    // ==========================================

    interaction: semantic.interaction,

    // ==========================================
    // GRADIENT
    // ==========================================

    gradient: colors.gradient[modeKey],

    // ==========================================
    // SHADOW
    // ==========================================

    shadow: colors.shadow[modeKey],

    // ==========================================
    // STATUS
    // ==========================================

    success: colors.status.success,
    warning: colors.status.warning,
    error: colors.status.error,
    info: colors.status.info,
  };
};
