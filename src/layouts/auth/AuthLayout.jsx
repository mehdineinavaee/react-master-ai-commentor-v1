import { useContext } from "react";

import SettingsContext from "../../context/SettingsContext";

import { Box, Paper, useTheme } from "@mui/material";

import JamehMosque from "../../assets/images/Jameh-Mosque.jpg";

const AuthLayout = ({ children }) => {
  const { baseImageUrl, settings } = useContext(SettingsContext);
  const theme = useTheme();

  // =========================================================
  // COVER IMAGE
  // =========================================================

  const coverImage = settings?.login_image
    ? `${baseImageUrl}/${settings.login_image}`
    : JamehMosque;

  return (
    <Box
      sx={{
        width: "100%",

        display: "flex",

        alignItems: "center",

        justifyContent: "center",

        px: {
          xs: 1.5,
          sm: 2,
          md: 0,
        },

        py: {
          xs: 2,
          sm: 3,
          md: 4,
        },
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",

          maxWidth: 1200,

          position: "relative",

          display: "flex",

          flexDirection: {
            xs: "column",
            md: "row",
          },

          overflow: "hidden",

          borderRadius: {
            xs: 4,
            sm: 4,
            md: 5,
          },

          // ===================================================
          // GLASS EFFECT
          // ===================================================

          background:
            theme.palette.mode === "dark"
              ? "linear-gradient(135deg, rgba(35, 38, 50, 0.72), rgba(18, 20, 28, 0.58))"
              : "linear-gradient(135deg, rgba(255,255,255,0.72), rgba(245,248,255,0.58))",

          backdropFilter: "blur(24px) saturate(180%)",

          WebkitBackdropFilter: "blur(24px) saturate(180%)",

          border:
            theme.palette.mode === "dark"
              ? "1px solid rgba(255,255,255,0.12)"
              : "1px solid rgba(255,255,255,0.75)",

          boxShadow:
            theme.palette.mode === "dark"
              ? `
                0 40px 100px rgba(0,0,0,0.45),
                0 15px 35px rgba(0,0,0,0.25),
                inset 0 1px 0 rgba(255,255,255,0.08)
              `
              : `
                0 40px 100px rgba(20,30,60,0.16),
                0 15px 35px rgba(20,30,60,0.08),
                inset 0 1px 0 rgba(255,255,255,0.9)
              `,
        }}
      >
        {/* =====================================================
            MOBILE COVER
        ===================================================== */}

        <Box
          aria-hidden="true"
          sx={{
            display: {
              xs: "block",
              md: "none",
            },

            position: "absolute",

            top: 0,
            left: 0,
            right: 0,

            height: 185,

            backgroundImage: `url("${coverImage}")`,

            backgroundPosition: "center top",

            backgroundSize: "cover",

            backgroundRepeat: "no-repeat",

            opacity: {
              xs: 0.48,
              sm: 0.42,
            },

            transform: "scale(1.04)",

            pointerEvents: "none",

            zIndex: 0,
          }}
        />

        {/* =====================================================
            DESKTOP COVER
        ===================================================== */}

        <Box
          aria-hidden="true"
          sx={{
            position: "relative",

            width: "50%",

            minHeight: 600,

            display: {
              xs: "none",
              md: "flex",
            },

            alignItems: "center",

            justifyContent: "center",

            overflow: "hidden",

            background: `url("${coverImage}") center/cover no-repeat`,

            zIndex: 1,
          }}
        />

        {/* =====================================================
            FORM AREA
        ===================================================== */}

        <Box
          sx={{
            position: "relative",

            width: {
              xs: "100%",
              md: "50%",
            },

            display: "flex",

            alignItems: "center",

            justifyContent: "center",

            px: {
              xs: 2.5,
              sm: 4,
              md: 5,
              lg: 6,
            },

            py: {
              xs: 4,
              sm: 5,
              md: 5,
            },

            boxSizing: "border-box",

            zIndex: 1,
          }}
        >
          <Box
            sx={{
              width: "100%",

              maxWidth: 520,
            }}
          >
            {children}
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default AuthLayout;
