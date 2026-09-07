import { useNavigate, useParams } from "react-router-dom";
import { Box, Button, Typography, useTheme } from "@mui/material";
import ErrorPage from "./ErrorPage";
import { errorConfig } from "./errorConfig";

const boxStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "100%",
};

const ErrorIndex = () => {
  const { code: urlCode } = useParams();
  const code = errorConfig[urlCode] ? urlCode : "404";
  const navigate = useNavigate();
  const theme = useTheme();

  const error = errorConfig[code];

  return (
    <Box sx={{ height: "100vh" }}>
      <Box sx={boxStyle}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Typography variant="h1" color="primary" sx={{ fontWeight: 700, fontSize: "100px" }}>
            {code}
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <ErrorPage title={error.title} subtitle={error.subtitle} />
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Button variant="contained" sx={{color: theme.palette.primary.contrastText}} onClick={() => navigate("/")}>
            بازگشت
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default ErrorIndex;
