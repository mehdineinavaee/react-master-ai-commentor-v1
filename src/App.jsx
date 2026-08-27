import { useContext } from "react";
import { CacheProvider } from "@emotion/react";
import {
  ThemeProvider,
  CssBaseline,
  Box,
  Toolbar,
  Container,
} from "@mui/material";
import AppRoutes from "./utils/routes";
import { useMode, ColorModeContext } from "./theme";
import AuthContext from "./context/AuthContext";
import ContextProviderWrapper from "./context/index";
import Footer from "./layouts/footer/index";
import Navbar from "./layouts/header/index";
import BackToTop from "./components/BackToTop";
import SnackBarComponent from "./components/SnackBarComponent";
import { createEmotionCache } from "./config/emotionCache";

function App() {
  const [theme, colorMode] = useMode();
  const { user } = useContext(AuthContext);
  const cache = createEmotionCache("rtl");

  return (
    <ColorModeContext.Provider value={colorMode}>
      <CacheProvider value={cache}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <ContextProviderWrapper>
            <Container>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  minHeight: "100vh",
                }}
              >
                <Toolbar>
                  <Navbar />
                </Toolbar>
                <Box
                  component="main"
                  sx={{ flex: 1, marginTop: "50px", marginBottom: "50px" }}
                >
                  <AppRoutes />
                </Box>
                <Footer />
              </Box>
              <SnackBarComponent />
              <BackToTop showBelow={1} />
            </Container>
          </ContextProviderWrapper>
        </ThemeProvider>
      </CacheProvider>
    </ColorModeContext.Provider>
  );
}

export default App;
