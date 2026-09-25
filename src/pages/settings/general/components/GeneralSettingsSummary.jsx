import {
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

import {
  CheckCircleRounded,
  LanguageRounded,
  ScheduleRounded,
  SettingsRounded,
} from "@mui/icons-material";

import { languageLabels, timezoneLabels } from "../data/generalSettingsData";

const GeneralSettingsSummary = ({ settings }) => {
  return (
    <Box
      sx={{
        position: {
          xs: "relative",
          lg: "sticky",
        },
        top: {
          lg: 24,
        },
        order: {
          xs: -1,
          lg: 0,
        },
      }}
    >
      <Card
        sx={{
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          boxShadow: "none",
          overflow: "hidden",
        }}
      >
        <CardContent sx={{ p: 2.5 }}>
          <Stack spacing={2.5}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.25,
              }}
            >
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  flexShrink: 0,
                  borderRadius: 2,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                }}
              >
                <SettingsRounded fontSize="small" />
              </Box>

              <Box sx={{ minWidth: 0 }}>
                <Typography
                  sx={{
                    fontSize: 14,
                    fontWeight: 700,
                  }}
                >
                  وضعیت تنظیمات
                </Typography>

                <Typography
                  sx={{
                    mt: 0.25,
                    fontSize: 11,
                    color: "text.secondary",
                  }}
                >
                  پیش‌نمایش تنظیمات فعلی
                </Typography>
              </Box>
            </Box>

            <Divider />

            <Box>
              <Typography
                sx={{
                  mb: 0.75,
                  fontSize: 10,
                  color: "text.secondary",
                }}
              >
                نام سامانه
              </Typography>

              <Box
                sx={{
                  p: 1.25,
                  borderRadius: 2,
                  bgcolor: "action.hover",
                  border: "1px solid",
                  borderColor: "divider",
                }}
              >
                <Typography
                  sx={{
                    fontSize: 12,
                    fontWeight: 700,
                    wordBreak: "break-word",
                  }}
                >
                  {settings.systemName || "بدون نام"}
                </Typography>
              </Box>
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 1,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <LanguageRounded
                  sx={{
                    fontSize: 18,
                    color: "text.secondary",
                  }}
                />

                <Typography
                  sx={{
                    fontSize: 11,
                    color: "text.secondary",
                  }}
                >
                  زبان پیش‌فرض
                </Typography>
              </Box>

              <Chip
                label={languageLabels[settings.language]}
                size="small"
                sx={{
                  height: 24,
                  borderRadius: 1.5,
                  fontSize: 9,
                  fontWeight: 600,
                  "& .MuiChip-label": {
                    px: 1,
                  },
                }}
              />
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 1,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <ScheduleRounded
                  sx={{
                    fontSize: 18,
                    color: "text.secondary",
                  }}
                />

                <Typography
                  sx={{
                    fontSize: 11,
                    color: "text.secondary",
                  }}
                >
                  منطقه زمانی
                </Typography>
              </Box>

              <Chip
                label={timezoneLabels[settings.timezone]}
                size="small"
                sx={{
                  height: 24,
                  borderRadius: 1.5,
                  fontSize: 9,
                  fontWeight: 600,
                  "& .MuiChip-label": {
                    px: 1,
                  },
                }}
              />
            </Box>

            <Divider />

            <Box
              sx={{
                p: 1.25,
                borderRadius: 2,
                bgcolor: "action.hover",
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <CheckCircleRounded
                sx={{
                  fontSize: 18,
                  color: "success.main",
                }}
              />

              <Typography
                sx={{
                  fontSize: 10,
                  color: "text.secondary",
                  lineHeight: 1.6,
                }}
              >
                تغییرات به‌صورت زنده در این بخش نمایش داده می‌شوند.
              </Typography>
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default GeneralSettingsSummary;
