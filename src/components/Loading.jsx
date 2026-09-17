import Logo from "../assets/images/Master-It.png";
import { Box, LinearProgress, Typography } from "@mui/material";

const Loading = () => {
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
        color="primary"
        sx={(theme) => ({
          width: "60%",
          marginBottom: 5,

          backgroundColor: theme.interaction.track,
        })}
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
