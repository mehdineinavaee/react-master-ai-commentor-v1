import { Avatar, Box, Typography } from "@mui/material";

import {
  AutoAwesomeRounded,
  FavoriteRounded,
  MoreHorizRounded,
  ReplyRounded,
  SendRounded,
} from "@mui/icons-material";

import MobilePreview from "../../../../components/MobilePreview";

const StoryAutomationPreview = ({ active, actionType, response }) => {
  return (
    <MobilePreview>
      <Box
        dir="rtl"
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          bgcolor: "common.black",
          color: "common.white",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Story Background */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            bgcolor: "background.paper",
            background:
              "linear-gradient(145deg, rgba(128,128,128,0.25), rgba(0,0,0,0.9))",
          }}
        />

        {/* Story Header */}
        <Box
          sx={{
            position: "relative",
            zIndex: 2,
            px: 1.5,
            pt: 1.5,
          }}
        >
          {/* Progress */}
          <Box
            dir="ltr"
            sx={{
              display: "flex",
              gap: 0.5,
              mb: 1.5,
            }}
          >
            <Box
              sx={{
                flex: 1,
                height: 2,
                borderRadius: 2,
                bgcolor: "common.white",
              }}
            />

            <Box
              sx={{
                flex: 1,
                height: 2,
                borderRadius: 2,
                bgcolor: "rgba(255,255,255,0.35)",
              }}
            />

            <Box
              sx={{
                flex: 1,
                height: 2,
                borderRadius: 2,
                bgcolor: "rgba(255,255,255,0.35)",
              }}
            />
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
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

                <Typography
                  variant="caption"
                  sx={{
                    opacity: 0.75,
                  }}
                >
                  ۲ ساعت پیش
                </Typography>
              </Box>
            </Box>

            <MoreHorizRounded />
          </Box>
        </Box>

        {/* Story Content */}
        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            px: 3,
          }}
        >
          <Box
            sx={{
              width: "100%",
              minHeight: 250,
              borderRadius: 3,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              bgcolor: "rgba(255,255,255,0.08)",
              border: "1px solid",
              borderColor: "rgba(255,255,255,0.12)",
              backdropFilter: "blur(8px)",
            }}
          >
            <AutoAwesomeRounded
              sx={{
                fontSize: 38,
                mb: 1.5,
              }}
            />

            <Typography variant="h6" fontWeight={800}>
              محصول جدید ما
            </Typography>

            <Typography
              variant="body2"
              sx={{
                mt: 1,
                opacity: 0.8,
              }}
            >
              برای اطلاعات بیشتر پیام دهید
            </Typography>
          </Box>
        </Box>

        {/* Automation Response */}
        <Box
          sx={{
            position: "relative",
            zIndex: 2,
            px: 1.5,
            pb: 1,
            opacity: active ? 1 : 0.45,
          }}
        >
          <Box
            sx={{
              mt: 1,
              p: 1.5,
              borderRadius: 2.5,
              bgcolor: "rgba(0,0,0,0.55)",
              border: "1px solid",
              borderColor: "rgba(255,255,255,0.12)",
              backdropFilter: "blur(10px)",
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
              {actionType === "reply" ? (
                <ReplyRounded sx={{ fontSize: 17 }} />
              ) : (
                <FavoriteRounded sx={{ fontSize: 17 }} />
              )}

              <Typography variant="caption" fontWeight={700}>
                {actionType === "reply" ? "پاسخ خودکار" : "واکنش خودکار"}
              </Typography>
            </Box>

            {actionType === "reply" ? (
              <Typography
                variant="body2"
                sx={{
                  lineHeight: 1.8,
                  whiteSpace: "pre-line",
                }}
              >
                {response}
              </Typography>
            ) : (
              <Typography
                variant="body2"
                sx={{
                  lineHeight: 1.8,
                }}
              >
                ❤️ واکنش خودکار به استوری
              </Typography>
            )}
          </Box>
        </Box>

        {/* Bottom Reply */}
        <Box
          sx={{
            position: "relative",
            zIndex: 2,
            px: 1.5,
            pb: 2,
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
              borderRadius: 22,
              display: "flex",
              alignItems: "center",
              border: "1px solid",
              borderColor: "rgba(255,255,255,0.5)",
            }}
          >
            <Typography
              variant="caption"
              sx={{
                opacity: 0.7,
              }}
            >
              پاسخ به استوری...
            </Typography>
          </Box>

          <SendRounded fontSize="small" />
        </Box>
      </Box>
    </MobilePreview>
  );
};

export default StoryAutomationPreview;
