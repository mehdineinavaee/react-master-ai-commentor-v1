import { SmartToyRounded } from "@mui/icons-material";
import { Box, Typography } from "@mui/material";

import MobilePreview from "../../../../components/MobilePreview";
import { toneDescriptions, tones } from "../data/aiPersonalityData";

const AIPersonalityPreview = ({ personality }) => {
  const selectedTone =
    tones.find((tone) => tone.value === personality.tone) || tones[0];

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
        <Box
          dir="rtl"
          sx={{
            height: "100%",
            bgcolor: "background.default",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Header */}
          <Box
            sx={{
              px: 1.5,
              py: 1.25,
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
                width: 34,
                height: 34,
                borderRadius: "50%",
                bgcolor: "primary.main",
                color: "primary.contrastText",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <SmartToyRounded sx={{ fontSize: 20 }} />
            </Box>

            <Box sx={{ minWidth: 0 }}>
              <Typography
                sx={{
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                دستیار هوش مصنوعی
              </Typography>

              <Typography
                sx={{
                  fontSize: 10,
                  color: "text.secondary",
                }}
              >
                آنلاین
              </Typography>
            </Box>
          </Box>

          {/* Conversation */}
          <Box
            sx={{
              flex: 1,
              px: 1.5,
              py: 5,
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              gap: 1.25,
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                alignSelf: "flex-start",
                maxWidth: "82%",
                px: 1.5,
                py: 1.1,
                borderRadius: "14px 14px 14px 4px",
                bgcolor: "action.selected",
              }}
            >
              <Typography
                sx={{
                  fontSize: 11,
                  lineHeight: 1.8,
                }}
              >
                سلام، میشه درباره محصولتون راهنمایی کنید؟
              </Typography>
            </Box>

            <Box
              sx={{
                alignSelf: "flex-end",
                maxWidth: "88%",
                px: 1.5,
                py: 1.2,
                borderRadius: "14px 14px 4px 14px",
                bgcolor: "primary.main",
                color: "primary.contrastText",
              }}
            >
              <Typography
                sx={{
                  fontSize: 11,
                  lineHeight: 1.9,
                  whiteSpace: "pre-line",
                }}
              >
                {personality.instructions ||
                  `سلام 👋
حتماً، با کمال میل راهنماییتون می‌کنم.
لطفاً سوالتون رو بفرمایید ❤️`}
              </Typography>
            </Box>

            <Box
              sx={{
                mt: 0.5,
                alignSelf: "center",
                px: 1.25,
                py: 0.75,
                borderRadius: 2,
                bgcolor: "action.hover",
              }}
            >
              <Typography
                sx={{
                  fontSize: 9,
                  color: "text.secondary",
                }}
              >
                لحن: {selectedTone.label}
              </Typography>
            </Box>
          </Box>

          {/* Personality Info */}
          <Box
            sx={{
              mx: 1.5,
              mb: 1.5,
              p: 1.25,
              borderRadius: 2,
              border: "1px solid",
              borderColor: "divider",
              bgcolor: "background.paper",
            }}
          >
            <Typography
              sx={{
                fontSize: 10,
                fontWeight: 700,
              }}
            >
              سبک پاسخ‌گویی
            </Typography>

            <Typography
              sx={{
                mt: 0.5,
                fontSize: 10,
                lineHeight: 1.7,
                color: "text.secondary",
              }}
            >
              {toneDescriptions[personality.tone]}
            </Typography>
          </Box>

          {/* Input */}
          <Box
            sx={{
              px: 1.25,
              pb: 1.5,
            }}
          >
            <Box
              sx={{
                minHeight: 30,
                px: 1.5,
                borderRadius: 5,
                border: "1px solid",
                borderColor: "divider",
                display: "flex",
                alignItems: "center",
                bgcolor: "background.paper",
              }}
            >
              <Typography
                sx={{
                  fontSize: 10,
                  color: "text.disabled",
                }}
              >
                پیام خود را بنویسید...
              </Typography>
            </Box>
          </Box>
        </Box>
      </MobilePreview>
    </Box>
  );
};

export default AIPersonalityPreview;
