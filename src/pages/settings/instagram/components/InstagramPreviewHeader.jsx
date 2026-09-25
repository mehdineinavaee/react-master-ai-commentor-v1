import { Box, Chip, Typography } from "@mui/material";
import { Instagram } from "@mui/icons-material";

export default function InstagramPreviewHeader({ activeFeatures }) {
  const isActive = activeFeatures === 3;

  return (
    <Box
      dir="rtl"
      sx={{
        mx: 1,
        mt: 1,
        px: 1.25,
        py: 0.9,
        display: "flex",
        alignItems: "center",
        gap: 0.75,
        borderRadius: 2.5,
        bgcolor: "background.paper",
        border: "1px solid",
        borderColor: "divider",
      }}
    >
      <Box
        sx={{
          width: 30,
          height: 30,
          flexShrink: 0,
          borderRadius: "50%",
          bgcolor: "common.black",
          color: "common.white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Instagram sx={{ fontSize: 17 }} />
      </Box>

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography
          sx={{
            fontSize: 11,
            fontWeight: 700,
            lineHeight: 1.4,
          }}
        >
          Instagram
        </Typography>

        <Typography
          sx={{
            fontSize: 9,
            color: "text.secondary",
            lineHeight: 1.4,
          }}
        >
          مدیریت اتصال و سرویس‌ها
        </Typography>
      </Box>

      <Chip
        label={isActive ? "فعال" : "محدود"}
        size="small"
        sx={{
          height: 21,
          borderRadius: 1.5,
          fontSize: 8,
          fontWeight: 600,
          color: isActive ? "success.main" : "text.secondary",
          bgcolor: isActive ? "success.lighter" : "action.hover",
          "& .MuiChip-label": {
            px: 0.8,
          },
        }}
      />
    </Box>
  );
}
