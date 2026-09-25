import {
  AutoAwesomeRounded,
  CheckCircleRounded,
  MoreHorizRounded,
} from "@mui/icons-material";
import { Box, Chip, Divider, Stack, Typography } from "@mui/material";

import MobilePreview from "../../../../components/MobilePreview";
import { getResponseText, modelNames } from "../data/aiSettingsData";

const AISettingsPreview = ({ settings }) => {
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
        display: "flex",
        justifyContent: "center",
        order: {
          xs: -1,
          lg: 0,
        },
      }}
    >
      <MobilePreview>
        {/* Chat Header */}
        <Box
          dir="rtl"
          sx={{
            px: 1.5,
            py: 1,
            display: "flex",
            alignItems: "center",
            gap: 1,
            borderBottom: "1px solid",
            borderColor: "divider",
            bgcolor: "background.paper",
          }}
        >
          <Box
            sx={{
              width: 30,
              height: 30,
              flexShrink: 0,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "primary.main",
              color: "primary.contrastText",
            }}
          >
            <AutoAwesomeRounded sx={{ fontSize: 17 }} />
          </Box>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              sx={{
                fontSize: 10,
                fontWeight: 700,
                lineHeight: 1.4,
              }}
            >
              دستیار هوشمند
            </Typography>

            <Typography
              sx={{
                fontSize: 8,
                color: settings.enabled ? "success.main" : "text.disabled",
                lineHeight: 1.4,
              }}
            >
              {settings.enabled ? "آنلاین" : "غیرفعال"}
            </Typography>
          </Box>

          <MoreHorizRounded
            sx={{
              fontSize: 18,
              color: "text.secondary",
            }}
          />
        </Box>

        {/* Chat */}
        <Box
          dir="rtl"
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            px: 1.25,
            pt: 2,
            overflow: "hidden",
          }}
        >
          {/* Model */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              mb: 2,
            }}
          >
            <Chip
              icon={<AutoAwesomeRounded sx={{ fontSize: 12 }} />}
              label={modelNames[settings.model]}
              size="small"
              sx={{
                height: 22,
                borderRadius: 1.5,
                fontSize: 8,
                "& .MuiChip-label": {
                  px: 0.8,
                },
              }}
            />
          </Box>

          {/* User Message */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-start",
              mb: 1.5,
            }}
          >
            <Box
              sx={{
                maxWidth: "78%",
                px: 1.25,
                py: 1,
                borderRadius: "12px 12px 12px 3px",
                bgcolor: "action.hover",
              }}
            >
              <Typography
                sx={{
                  fontSize: 9,
                  lineHeight: 1.7,
                }}
              >
                سلام، می‌تونی بهم کمک کنی؟
              </Typography>
            </Box>
          </Box>

          {/* AI Message */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              mb: 1.5,
            }}
          >
            <Box
              sx={{
                maxWidth: "82%",
                px: 1.25,
                py: 1,
                borderRadius: "12px 12px 3px 12px",
                bgcolor: settings.enabled
                  ? "primary.main"
                  : "action.disabledBackground",
                color: settings.enabled
                  ? "primary.contrastText"
                  : "text.disabled",
                opacity: settings.enabled ? 1 : 0.8,
              }}
            >
              <Typography
                sx={{
                  fontSize: 9,
                  lineHeight: 1.8,
                  whiteSpace: "pre-line",
                }}
              >
                {getResponseText(settings)}
              </Typography>
            </Box>
          </Box>

          {/* Settings Info */}
          <Box
            sx={{
              mt: "auto",
              mb: 1,
              p: 1.25,
              borderRadius: 2,
              bgcolor: "background.paper",
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <Stack spacing={0.8}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Typography
                  sx={{
                    fontSize: 8,
                    color: "text.secondary",
                  }}
                >
                  مدل
                </Typography>

                <Typography
                  sx={{
                    fontSize: 8,
                    fontWeight: 700,
                  }}
                >
                  {modelNames[settings.model]}
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Typography
                  sx={{
                    fontSize: 8,
                    color: "text.secondary",
                  }}
                >
                  خلاقیت
                </Typography>

                <Typography
                  sx={{
                    fontSize: 8,
                    fontWeight: 700,
                  }}
                >
                  {settings.creativity}%
                </Typography>
              </Box>

              <Divider />

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                }}
              >
                <CheckCircleRounded
                  sx={{
                    fontSize: 12,
                    color: settings.enabled ? "success.main" : "text.disabled",
                  }}
                />

                <Typography
                  sx={{
                    fontSize: 8,
                    color: settings.enabled ? "success.main" : "text.disabled",
                  }}
                >
                  {settings.enabled
                    ? "هوش مصنوعی فعال است"
                    : "هوش مصنوعی غیرفعال است"}
                </Typography>
              </Box>
            </Stack>
          </Box>

          {/* Input */}
          <Box
            sx={{
              mb: 1,
              px: 1.25,
              py: 0.9,
              borderRadius: 2,
              border: "1px solid",
              borderColor: "divider",
              bgcolor: "background.paper",
            }}
          >
            <Typography
              sx={{
                fontSize: 8,
                color: "text.disabled",
              }}
            >
              پیام خود را بنویسید...
            </Typography>
          </Box>
        </Box>
      </MobilePreview>
    </Box>
  );
};

export default AISettingsPreview;
