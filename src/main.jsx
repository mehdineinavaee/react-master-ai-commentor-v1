import { StrictMode, Suspense } from "react";
import { BrowserRouter } from "react-router-dom";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "@mui/material/styles";
import { CacheProvider } from "@emotion/react";

import "./index.css";

import App from "./App.jsx";
import Loading from "./components/Loading";
import ErrorBoundaryWrapper from "./errors/ErrorBoundary.jsx";
import AppProviders from "./context/AppProviders.jsx";

import { ColorModeContext, useMode } from "./theme/ColorModeContext.jsx";
import { createEmotionCache } from "./config/emotionCache";

const Root = () => {
  const [theme, colorMode] = useMode();

  const cache = createEmotionCache(theme.direction);

  return (
    <ColorModeContext.Provider value={colorMode}>
      <CacheProvider value={cache}>
        <ThemeProvider theme={theme}>
          <ErrorBoundaryWrapper>
            <Suspense fallback={<Loading />}>
              <BrowserRouter>
                <AppProviders>
                  <App />
                </AppProviders>
              </BrowserRouter>
            </Suspense>
          </ErrorBoundaryWrapper>
        </ThemeProvider>
      </CacheProvider>
    </ColorModeContext.Provider>
  );
};

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
