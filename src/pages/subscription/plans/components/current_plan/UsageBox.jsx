import { Box, Typography } from "@mui/material";

const UsageBox = ({ icon, title, value }) => {
  return (
    <Box
      sx={{
        minWidth: {
          xs: 85,
          sm: 110,
        },
        px: 1.5,
        py: 1.2,
        borderRadius: 2,
        bgcolor: "action.hover",
        textAlign: "center",
      }}
    >
      <Box
        sx={{
          color: "primary.main",
          display: "flex",
          justifyContent: "center",
          mb: 0.3,
          "& svg": {
            fontSize: 19,
          },
        }}
      >
        {icon}
      </Box>

      <Typography
        sx={{
          fontSize: 15,
          fontWeight: 900,
        }}
      >
        {value}
      </Typography>

      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ fontSize: 10 }}
      >
        {title}
      </Typography>
    </Box>
  );
};

export default UsageBox;
