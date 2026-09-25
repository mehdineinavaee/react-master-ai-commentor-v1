import { Avatar, Box, IconButton, Typography } from "@mui/material";

import {
  AlternateEmailRounded,
  FavoriteBorderRounded,
  MoreHorizRounded,
  SendRounded,
} from "@mui/icons-material";

import MobilePreview from "../../../../components/MobilePreview";

const MentionAutomationPreview = ({ active, response }) => {
  return (
    <MobilePreview>
      <Box
        dir="rtl"
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          bgcolor: "background.default",
        }}
      >
        {/* Header */}
        <Box
          dir="ltr"
          sx={{
            px: 1.5,
            py: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid",
            borderColor: "divider",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Avatar
              sx={{
                width: 36,
                height: 36,
                bgcolor: "primary.main",
                fontSize: 14,
              }}
            >
              M
            </Avatar>

            <Box>
              <Typography variant="body2" fontWeight={700}>
                my_business
              </Typography>

              <Typography variant="caption" color="text.secondary">
                Instagram
              </Typography>
            </Box>
          </Box>

          <IconButton size="small">
            <MoreHorizRounded fontSize="small" />
          </IconButton>
        </Box>

        {/* Mentioned Story */}
        <Box
          dir="rtl"
          sx={{
            flex: 1,
            overflow: "hidden",
            position: "relative",
          }}
        >
          <Box
            sx={{
              mx: 1.5,
              mt: 1.5,
              height: 250,
              borderRadius: 3,
              position: "relative",
              overflow: "hidden",
              bgcolor: "action.hover",
              background:
                "linear-gradient(145deg, rgba(128,128,128,0.2), rgba(0,0,0,0.75))",
            }}
          >
            <Box
              sx={{
                position: "absolute",
                top: 12,
                left: 12,
                right: 12,
                height: 2,
                borderRadius: 2,
                bgcolor: "rgba(255,255,255,0.9)",
              }}
            />

            <Box
              dir="ltr"
              sx={{
                position: "absolute",
                top: 28,
                right: 14,
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Avatar
                sx={{
                  width: 32,
                  height: 32,
                  bgcolor: "primary.main",
                  fontSize: 12,
                }}
              >
                A
              </Avatar>

              <Typography
                variant="caption"
                fontWeight={700}
                sx={{
                  color: "common.white",
                }}
              >
                ali_nazari
              </Typography>
            </Box>

            <Box
              sx={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Typography
                variant="h6"
                fontWeight={800}
                sx={{
                  color: "common.white",
                }}
              >
                استوری محصول
              </Typography>
            </Box>

            <Box
              sx={{
                position: "absolute",
                bottom: 14,
                left: 14,
                right: 14,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <FavoriteBorderRounded
                sx={{
                  color: "common.white",
                }}
              />

              <Typography
                variant="caption"
                sx={{
                  color: "common.white",
                }}
              >
                @my_business را منشن کرد
              </Typography>
            </Box>
          </Box>

          {/* Mention Notification */}
          <Box
            sx={{
              mx: 1.5,
              mt: 1.5,
              p: 1.25,
              borderRadius: 2,
              bgcolor: "action.hover",
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.75,
                mb: 0.75,
              }}
            >
              <AlternateEmailRounded
                sx={{
                  fontSize: 16,
                  color: "primary.main",
                }}
              />

              <Typography
                variant="caption"
                fontWeight={700}
                color="primary.main"
              >
                منشن جدید
              </Typography>
            </Box>

            <Typography
              variant="body2"
              sx={{
                lineHeight: 1.7,
              }}
            >
              شما در یک استوری منشن شده‌اید.
            </Typography>
          </Box>

          {/* Automatic Response */}
          <Box
            sx={{
              mx: 1.5,
              mt: 1,
              p: 1.25,
              borderRadius: 2,
              bgcolor: "action.hover",
              border: "1px solid",
              borderColor: "divider",
              opacity: active ? 1 : 0.45,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.75,
                mb: 0.75,
              }}
            >
              <SendRounded
                sx={{
                  fontSize: 15,
                  color: "primary.main",
                }}
              />

              <Typography
                variant="caption"
                fontWeight={700}
                color="primary.main"
              >
                پاسخ خودکار
              </Typography>
            </Box>

            <Typography
              variant="body2"
              sx={{
                lineHeight: 1.8,
                whiteSpace: "pre-line",
              }}
            >
              {response}
            </Typography>
          </Box>
        </Box>

        {/* Bottom */}
        <Box
          sx={{
            px: 1.5,
            py: 1.25,
            borderTop: "1px solid",
            borderColor: "divider",
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <Box
            sx={{
              flex: 1,
              height: 20,
              display: "flex",
              borderColor: "divider",
            }}
          />
        </Box>
      </Box>
    </MobilePreview>
  );
};

export default MentionAutomationPreview;
