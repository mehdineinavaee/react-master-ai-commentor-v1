import { Typography, Box } from "@mui/material";

const ErrorPage = ({ title, subtitle }) => {
  return (
    <Box
      sx={{
        textAlign: "center",
        margin: "auto auto 30px auto",
      }}
    >
      <Typography
        variant="h3"
        color="primary"
        sx={{ fontWeight: "700", mb: "10px" }}
      >
        {title}
      </Typography>
      <Typography variant="h5" color="secondary">
        {subtitle}
      </Typography>
    </Box>
  );
};

export default ErrorPage;
