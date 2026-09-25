import { AutoAwesomeRounded, MoreHorizRounded } from "@mui/icons-material";

import { Box, Typography } from "@mui/material";

export default function AIChatHeader({ enabled }) {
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
          bgcolor: "primary.main",
          color: "primary.contrastText",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <AutoAwesomeRounded sx={{ fontSize: 16 }} />
      </Box>

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography
          sx={{
            fontSize: 11,
            fontWeight: 700,
            lineHeight: 1.4,
          }}
        >
          دستیار هوشمند
        </Typography>

        <Typography
          sx={{
            fontSize: 9,
            color: "text.secondary",
            lineHeight: 1.4,
          }}
        >
          {enabled ? "فعال و آماده پاسخ‌گویی" : "غیرفعال"}
        </Typography>
      </Box>

      <MoreHorizRounded
        sx={{
          fontSize: 17,
          color: "text.secondary",
        }}
      />
    </Box>
  );
}
