import { Box, Switch, Typography } from "@mui/material";

export default function AIEnabledField({ enabled, onChange }) {
  return (
    <Box
      sx={{
        p: 2,
        borderRadius: 2.5,
        bgcolor: "action.hover",
        border: "1px solid",
        borderColor: "divider",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 2,
      }}
    >
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="body1" fontWeight={600}>
          فعال‌سازی پاسخ‌گویی هوشمند
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mt: 0.5,
            lineHeight: 1.7,
          }}
        >
          در صورت فعال بودن، سیستم می‌تواند پاسخ‌های هوشمند تولید کند.
        </Typography>
      </Box>

      <Switch checked={enabled} onChange={onChange} color="primary" />
    </Box>
  );
}
