import { Box, Stack, Typography } from "@mui/material";

const Stat = ({ icon, title, value }) => {
  return (
    <Box
      sx={{
        bgcolor: "action.hover",
        borderRadius: 1.5,
        p: 1,
      }}
    >
      <Stack direction="row" spacing={0.7} sx={{ alignItems: "center" }}>
        <Box
          sx={{
            color: "primary.main",
            display: "flex",
            "& svg": {
              fontSize: 16,
            },
          }}
        >
          {icon}
        </Box>

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ fontSize: 10 }}
        >
          {title}
        </Typography>
      </Stack>

      <Typography
        sx={{
          fontSize: 13,
          fontWeight: 800,
          mt: 0.3,
        }}
      >
        {value}
      </Typography>
    </Box>
  );
};

export default Stat;
