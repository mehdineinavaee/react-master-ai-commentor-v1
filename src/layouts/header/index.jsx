import * as React from "react";
import { useNavigate } from "react-router-dom";
import AuthContext from "../../context/AuthContext";
import { styled, alpha, useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import MenuIcon from "@mui/icons-material/Menu";
import { ColorModeContext } from "../../theme/ColorModeContext";
import CartContext from "../../context/CartContext";
import {
  DarkModeOutlined,
  LightModeOutlined,
  AppRegistrationRounded,
  Login,
  Logout,
  ShoppingCartOutlined,
} from "@mui/icons-material";
import IconComponent from "./IconComponent";
import SitemarkIcon from "../components/SitemarkIcon";
import Sidebar from "../sidebar/index";
import MenuContext from "../../context/MenuContext";
import DesktopMenu from "./DesktopMenu";

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexShrink: 0,
  borderRadius: `calc(${theme.shape.borderRadius}px + 8px)`,
  backdropFilter: "blur(24px)",
  border: "1px solid",
  borderColor: (theme.vars || theme).palette.divider,
  backgroundColor: theme.vars
    ? `rgba(${theme.vars.palette.background.defaultChannel} / 0.4)`
    : alpha(theme.palette.background.default, 0.4),
  boxShadow: (theme.vars || theme).shadows[1],
  padding: "8px 12px",
}));

export default function Navbar() {
  const { pages } = React.useContext(MenuContext);

  const navigate = useNavigate();

  const theme = useTheme();
  const mode = theme.palette.mode;
  const colorMode = React.useContext(ColorModeContext);

  const { user, logout } = React.useContext(AuthContext);
  const [loadingLogoutButton, setLoadingLogoutButton] = React.useState(true);

  const { cartItems } = React.useContext(CartContext);

  const [state, setState] = React.useState({
    top: false,
    left: false,
    bottom: false,
    right: false,
  });

  const toggleDrawer = (anchor, open) => (event) => {
    if (
      event?.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }

    setState((prev) => ({
      ...prev,
      [anchor]: open,
    }));
  };

  const handleLogout = async () => {
    setLoadingLogoutButton(false);

    try {
      await logout();
    } finally {
      setLoadingLogoutButton(true);
    }
  };

  return (
    <AppBar
      position="fixed"
      enableColorOnDark
      sx={{
        boxShadow: 0,
        bgcolor: "transparent",
        backgroundImage: "none",
        mt: "calc(var(--template-frame-height, 0px) + 28px)",
      }}
    >
      <Container maxWidth="lg">
        <StyledToolbar variant="dense" disableGutters>
          <Box
            sx={{
              flexGrow: 1,
              display: "flex",
              alignItems: "center",
              px: 0,
            }}
          >
            <SitemarkIcon link />

            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                marginLeft: "15px",
              }}
            >
              <DesktopMenu items={pages} navigate={navigate} />
            </Box>
          </Box>

          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              gap: 1.5,
            }}
          >
            {/* ورود و ثبت‌نام */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              {user === null ? (
                <>
                  <Button
                    startIcon={<AppRegistrationRounded />}
                    onClick={() => navigate("/register")}
                    variant="outlined"
                    size="small"
                  >
                    ثبت‌نام
                  </Button>

                  <Button
                    startIcon={<Login />}
                    onClick={() => navigate("/login")}
                    variant="contained"
                    size="small"
                  >
                    ورود
                  </Button>
                </>
              ) : (
                <Button
                  color="primary"
                  loadingPosition="start"
                  loading={!loadingLogoutButton}
                  startIcon={<Logout />}
                  variant="contained"
                  size="small"
                  onClick={handleLogout}
                >
                  خروج
                </Button>
              )}
            </Box>

            {/* جداکننده */}
            <Box
              sx={{
                height: 28,
                width: "1px",
                bgcolor: "divider",
                mx: 0.5,
              }}
            />

            {/* ابزارها */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.5,
              }}
            >
              <IconComponent
                title="سبد خرید"
                icon={<ShoppingCartOutlined />}
                event={() => navigate("/cart")}
                cartItems={cartItems}
              />

              <IconComponent
                title={mode === "light" ? "تاریک" : "روشن"}
                icon={
                  mode === "dark" ? <LightModeOutlined /> : <DarkModeOutlined />
                }
                event={colorMode.toggleColorMode}
              />
            </Box>
          </Box>

          <Box
            sx={{
              display: { xs: "flex", md: "none" },
              gap: 1,
            }}
          >
            <IconComponent
              title="منو"
              icon={<MenuIcon />}
              event={toggleDrawer("left", true)}
            />

            <Sidebar state={state} toggleDrawer={toggleDrawer} />
          </Box>
        </StyledToolbar>
      </Container>
    </AppBar>
  );
}
