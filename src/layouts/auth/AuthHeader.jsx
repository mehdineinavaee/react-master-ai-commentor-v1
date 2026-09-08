import { Avatar, Box, Typography, useTheme } from "@mui/material";

const AuthHeader = ({ icon, title, subtitle }) => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        position: "relative",

        textAlign: "center",

        pt: {
          xs: 1,
          sm: 2,
        },

        pb: 5,
      }}
    >
      {/* =====================================================
        ICON
      ===================================================== */}

      <Avatar
        sx={{
          width: 68,

          height: 68,

          mx: "auto",

          mb: 2,

          background: `linear-gradient(
            135deg,
            ${theme.palette.primary.main},
            ${theme.palette.secondary.main}
          )`,

          color: "#fff",

          boxShadow: `0 10px 30px ${theme.palette.primary.main}40`,
        }}
      >
        {icon}
      </Avatar>

      {/* =====================================================
        TITLE
      ===================================================== */}

      <Typography
        component="h1"
        variant="h5"
        fontWeight={800}
        color="text.primary"
        sx={{
          mb: subtitle ? 1 : 0,
        }}
      >
        {title}
      </Typography>

      {/* =====================================================
        SUBTITLE
      ===================================================== */}

      {subtitle && (
        <Typography variant="body2" color="text.secondary">
          {subtitle}
        </Typography>
      )}
    </Box>
  );
};

export default AuthHeader;
