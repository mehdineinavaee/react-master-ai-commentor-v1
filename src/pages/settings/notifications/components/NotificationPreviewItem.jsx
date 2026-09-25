import { Box, Typography } from "@mui/material";

export default function NotificationPreviewItem({
  icon: Icon,
  title,
  description,
  time,
}) {
  return (
    <Box
      sx={{
        p: 1.25,
        borderRadius: 2,
        bgcolor: "action.hover",
        display: "flex",
        alignItems: "flex-start",
        gap: 1,
      }}
    >
      <Box
        sx={{
          width: 30,
          height: 30,
          flexShrink: 0,
          borderRadius: 1.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "background.paper",
          color: "primary.main",
          border: "1px solid",
          borderColor: "divider",
        }}
      >
        <Icon sx={{ fontSize: 16 }} />
      </Box>

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography
          sx={{
            fontSize: 9,
            fontWeight: 700,
          }}
        >
          {title}
        </Typography>

        <Typography
          sx={{
            mt: 0.35,
            fontSize: 8,
            lineHeight: 1.7,
            color: "text.secondary",
          }}
        >
          {description}
        </Typography>

        <Typography
          sx={{
            mt: 0.4,
            fontSize: 7,
            color: "text.disabled",
          }}
        >
          {time}
        </Typography>
      </Box>
    </Box>
  );
}
