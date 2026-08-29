import { createTheme } from "@mui/material/styles";

import { tokens } from "./tokens";
import { palette } from "./palette";
import { typography } from "./typography";
import { components } from "./components";

export const themeSettings = (mode) => {
  const themeTokens = tokens(mode);

  const themePalette = palette(mode, themeTokens);

  return {
    direction: "rtl",

    palette: themePalette,

    typography,

    surface: themeTokens.surface,

    gradient: themeTokens.gradient,

    border: themeTokens.border,

    overlay: themeTokens.overlay,

    shadow: themeTokens.shadow,

    interaction: themeTokens.interaction,

    components: components(mode, themePalette, themeTokens),
  };
};

export const createAppTheme = (mode) => {
  return createTheme(themeSettings(mode));
};
