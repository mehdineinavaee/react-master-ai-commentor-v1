import { useContext } from "react";
import { CacheProvider } from "@emotion/react";
import { CssBaseline, Box, Toolbar, Container } from "@mui/material";
import AppRoutes from "./utils/routes";
import AuthContext from "./context/AuthContext";
import ContextProviderWrapper from "./context/index";
import Footer from "./layouts/footer/index";
import Navbar from "./layouts/header/index";
import BackToTop from "./components/BackToTop";
import SnackBarComponent from "./components/SnackBarComponent";
import { createEmotionCache } from "./config/emotionCache";

function App() {
  const { user } = useContext(AuthContext);
  const cache = createEmotionCache("rtl");

  return (
    <CacheProvider value={cache}>
      <CssBaseline />

      <ContextProviderWrapper>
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
            sx={{
              flex: 1,
              mt: "50px",
              mb: "50px",
            }}
          >
            <Container>
              <AppRoutes />
            </Container>
          </Box>

          <Footer />

          <SnackBarComponent />
          <BackToTop showBelow={1} />
        </Box>
      </ContextProviderWrapper>
    </CacheProvider>
  );
}

export default App;
