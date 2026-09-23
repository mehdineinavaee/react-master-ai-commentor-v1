import createCache from "@emotion/cache";
import rtlPlugin from "stylis-plugin-rtl";

export const createEmotionCache = (direction = "rtl") => {
  return createCache({
    key: `mui-${direction}`,
    stylisPlugins: direction === "rtl" ? [rtlPlugin] : [],
    prepend: true,
  });
};
