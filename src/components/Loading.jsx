import { Box, LinearProgress, Typography, useTheme } from "@mui/material";
import Logo from "../assets/images/Master-It.png";
import { tokens } from "../theme";

const Loading = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <Box
      sx={{
        width: "100%",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <img
        src={Logo}
        alt="Master it Logo"
        style={{
          width: 250,
          marginBottom: 30,
          animation: "logo-animation 2s infinite",
        }}
      />
      <LinearProgress
        sx={{
          width: "60%",
          marginBottom: 5,
          "& .MuiLinearProgress-bar": {
            backgroundColor: colors.primary[500],
          },
        }}
      />
      <Typography variant="h6" color="text.primary">
        LOADING
      </Typography>

      <style>{`
        @keyframes logo-animation {
          0% {
            transform: scale(1); /* اندازه معمولی */
          }
          50% {
            transform: scale(1.1); /* بزرگ‌تر شدن */
          }
          100% {
            transform: scale(1); /* بازگشت به اندازه اولیه */
          }
        }
      `}</style>
    </Box>
  );
};

export default Loading;
