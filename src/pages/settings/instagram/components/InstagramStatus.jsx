import { Box, Stack, Typography } from "@mui/material";
import { CheckCircleRounded } from "@mui/icons-material";

export default function InstagramStatus({ disconnectNotification }) {
  return (
    <Box
      dir="rtl"
      sx={{
        mx: 1,
        mt: 1.5,
        p: 1.25,
        borderRadius: 2,
        bgcolor: disconnectNotification ? "action.hover" : "warning.lighter",
        border: "1px solid",
        borderColor: "divider",
      }}
    >
      <Stack
        direction="row"
        sx={{
          alignItems: "center",
        }}
      >
        <CheckCircleRounded
          sx={{
            flexShrink: 0,
            fontSize: 14,
            color: disconnectNotification ? "success.main" : "warning.main",
          }}
        />

        <Typography
          sx={{
            ml: 1,
            fontSize: 8,
            fontWeight: 600,
          }}
        >
          {disconnectNotification
            ? "نظارت بر اتصال فعال است"
            : "اعلان قطع اتصال غیرفعال است"}
        </Typography>
      </Stack>

      <Typography
        sx={{
          mt: 0.5,
          fontSize: 7.5,
          lineHeight: 1.7,
          color: "text.secondary",
        }}
      >
        وضعیت سرویس‌ها با تنظیمات فعلی شما نمایش داده می‌شود.
      </Typography>
    </Box>
  );
}
