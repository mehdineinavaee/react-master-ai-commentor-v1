import { createContext, useMemo, useState } from "react";

import { createAppTheme } from "./theme";

const STORAGE_KEY = "theme-preference";

export const ColorModeContext = createContext({
  toggleColorMode: () => {},
});

export const useMode = () => {
  const getInitialMode = () => {
    if (typeof window === "undefined") {
      return "light";
    }

    const savedMode = window.localStorage.getItem(STORAGE_KEY);

    return savedMode === "dark" ? "dark" : "light";
  };

  const [mode, setMode] = useState(getInitialMode);

  const colorMode = useMemo(
    () => ({
      toggleColorMode: () => {
        setMode((previousMode) => {
          const newMode = previousMode === "light" ? "dark" : "light";

          window.localStorage.setItem(STORAGE_KEY, newMode);

          return newMode;
        });
      },
    }),
    [],
  );

  const theme = useMemo(() => createAppTheme(mode), [mode]);

  return [theme, colorMode];
};
