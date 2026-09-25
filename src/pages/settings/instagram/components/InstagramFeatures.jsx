import { Box, Chip, Stack, Typography } from "@mui/material";

export default function InstagramFeatures({ settings, featureItems }) {
  return (
    <Box
      dir="rtl"
      sx={{
        px: 1,
        pt: 1.5,
      }}
    >
      <Typography
        sx={{
          px: 0.5,
          mb: 0.75,
          fontSize: 10,
          fontWeight: 700,
        }}
      >
        سرویس‌های فعال
      </Typography>

      <Stack spacing={1}>
        {featureItems.map((item) => {
          const Icon = item.icon;
          const enabled = settings[item.key];

          return (
            <Box
              key={item.key}
              sx={{
                p: 1.15,
                borderRadius: 2,
                bgcolor: enabled ? "background.paper" : "action.hover",
                border: "1px solid",
                borderColor: "divider",
                display: "flex",
                alignItems: "center",
                gap: 1,
                opacity: enabled ? 1 : 0.65,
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
                  bgcolor: enabled ? "primary.main" : "action.selected",
                  color: enabled ? "primary.contrastText" : "text.disabled",
                }}
              >
                <Icon sx={{ fontSize: 16 }} />
              </Box>

              <Box
                sx={{
                  flex: 1,
                  minWidth: 0,
                }}
              >
                <Typography
                  sx={{
                    fontSize: 9,
                    fontWeight: 700,
                  }}
                >
                  {item.title}
                </Typography>

                <Typography
                  sx={{
                    mt: 0.25,
                    fontSize: 7.5,
                    color: "text.secondary",
                  }}
                >
                  {item.description}
                </Typography>
              </Box>

              <Chip
                label={enabled ? "فعال" : "خاموش"}
                size="small"
                sx={{
                  height: 19,
                  borderRadius: 1.25,
                  fontSize: 7,
                  fontWeight: 600,
                  "& .MuiChip-label": {
                    px: 0.7,
                  },
                }}
              />
            </Box>
          );
        })}
      </Stack>
    </Box>
  );
}
