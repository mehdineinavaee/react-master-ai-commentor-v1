import { CheckCircleRounded } from "@mui/icons-material";
import { Box, Typography } from "@mui/material";

export default function AIChatFooter({ enabled }) {
  return (
    <Box
      dir="rtl"
      sx={{
        mx: 1.25,
        mb: 1,
        px: 1.25,
        py: 0.9,
        borderRadius: 2,
        bgcolor: "action.hover",
        display: "flex",
        alignItems: "center",
        gap: 0.75,
      }}
    >
      <CheckCircleRounded
        sx={{
          fontSize: 14,
          color: enabled ? "success.main" : "text.disabled",
        }}
      />

      <Typography
        sx={{
          flex: 1,
          fontSize: 8,
          color: enabled ? "success.main" : "text.secondary",
        }}
      >
        {enabled ? "پاسخ‌گویی هوشمند فعال است" : "پاسخ‌گویی هوشمند غیرفعال است"}
      </Typography>
    </Box>
  );
}
