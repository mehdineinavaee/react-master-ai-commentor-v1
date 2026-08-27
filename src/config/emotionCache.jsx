import createCache from "@emotion/cache";
import rtlPlugin from "stylis-plugin-rtl";
import { prefixer } from "stylis";

export const createEmotionCache = (direction = "rtl") => {
  if (!["rtl", "ltr"].includes(direction)) {
    console.warn("Invalid direction, defaulting to 'ltr'");
    direction = "ltr";
  }
  return createCache({
    key: `mui-${direction}`,
    stylisPlugins: direction === "rtl" ? [prefixer, rtlPlugin] : [],
    prepend: true,
  });
};
