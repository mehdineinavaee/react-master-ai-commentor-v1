import { Avatar, Box, Chip, Typography } from "@mui/material";

import { KeyRounded, MoreHorizRounded, SendRounded } from "@mui/icons-material";

import MobilePreview from "../../../../components/MobilePreview";

const KeywordAutomationPreview = ({ keywords }) => {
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
                width: 35,
                height: 35,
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
                پیام‌ها
              </Typography>
            </Box>
          </Box>

          <MoreHorizRounded fontSize="small" />
        </Box>

        {/* Chat */}
        <Box
          sx={{
            flex: 1,
            overflow: "hidden",
            px: 1.5,
            pt: 2,
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              mb: 2,
            }}
          >
            <Typography variant="caption" color="text.secondary">
              امروز
            </Typography>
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
                p: 1.25,
                borderRadius: 2.5,
                bgcolor: "action.hover",
              }}
            >
              <Typography
                variant="body2"
                sx={{
                  lineHeight: 1.8,
                }}
              >
                سلام، قیمت محصول چنده؟
              </Typography>
            </Box>
          </Box>

          {/* Trigger Detection */}
          <Box
            sx={{
              my: 2,
              p: 1.25,
              borderRadius: 2,
              border: "1px solid",
              borderColor: "divider",
              bgcolor: "action.hover",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.75,
                mb: 1,
              }}
            >
              <KeyRounded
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
                کلمات فعال‌کننده
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 0.75,
              }}
            >
              {keywords.length > 0 ? (
                keywords.map((keyword) => (
                  <Chip
                    key={keyword}
                    label={keyword}
                    size="small"
                    variant="outlined"
                    sx={{
                      height: 24,
                      borderRadius: 1.5,
                      fontSize: 11,
                      "& .MuiChip-label": {
                        textAlign: "right",
                        unicodeBidi: "plaintext",
                      },
                    }}
                  />
                ))
              ) : (
                <Typography variant="caption" color="text.secondary">
                  هنوز کلمه‌ای اضافه نشده است.
                </Typography>
              )}
            </Box>
          </Box>

          {/* Automation */}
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
                p: 1.25,
                borderRadius: 2.5,
                bgcolor: "primary.main",
                color: "primary.contrastText",
              }}
            >
              <Typography
                variant="caption"
                sx={{
                  display: "block",
                  mb: 0.5,
                  opacity: 0.8,
                }}
              >
                پاسخ خودکار
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  lineHeight: 1.8,
                  unicodeBidi: "plaintext",
                }}
              >
                کلمه «قیمت» شناسایی شد.
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Message Input */}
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
              height: 30,
              px: 1.5,
              borderRadius: 20,
              display: "flex",
              alignItems: "center",
              bgcolor: "action.hover",
            }}
          >
            <Typography variant="caption" color="text.secondary">
              پیام...
            </Typography>
          </Box>

          <SendRounded fontSize="small" color="primary" />
        </Box>

        {/* Home Indicator */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            pb: 1,
          }}
        />
      </Box>
    </MobilePreview>
  );
};

export default KeywordAutomationPreview;
