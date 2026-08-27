import { useNavigate, useParams } from "react-router-dom";
import { Box, Button, Typography, useTheme } from "@mui/material";
import ErrorPage from "./ErrorPage";
import { errorConfig } from "./errorConfig";
import { tokens } from "../theme";

const boxStyle = {
  position: "absolute",
  top: "60%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "100%",
};

const ErrorIndex = () => {
  const { code: urlCode } = useParams();
  const code = errorConfig[urlCode] ? urlCode : "404";
  const navigate = useNavigate();

  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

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
          <Typography
            sx={{
              fontSize: "100px",
              fontWeight: 700,
              color: colors.primary[500],
            }}
          >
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
          <Button variant="contained" onClick={() => navigate("/")}>
            بازگشت
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default ErrorIndex;
