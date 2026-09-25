import {
  ChatRounded,
  FavoriteBorderRounded,
  SendRounded,
} from "@mui/icons-material";

import { Box, Stack, Typography } from "@mui/material";

import MobilePreview from "../../../../components/MobilePreview";

const AutomaticCommentPreview = ({ selectedRule }) => {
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
          {/* Instagram Header */}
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
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "primary.contrastText",
                fontWeight: 700,
                fontSize: 13,
              }}
            >
              AI
            </Box>

            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                sx={{
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                my_business
              </Typography>

              <Typography
                sx={{
                  fontSize: 10,
                  color: "text.secondary",
                }}
              >
                پست جدید
              </Typography>
            </Box>
          </Box>

          {/* Post */}
          <Box
            sx={{
              px: 1.5,
              pt: 1.5,
            }}
          >
            <Box
              sx={{
                width: "100%",
                height: 145,
                borderRadius: 2,
                bgcolor: "action.selected",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Typography
                sx={{
                  fontSize: 18,
                  fontWeight: 800,
                  color: "text.secondary",
                }}
              >
                محصول جدید ✨
              </Typography>
            </Box>

            <Stack
              direction="row"
              spacing={1.25}
              sx={{
                mt: 1.25,
                alignItems: "center",
              }}
            >
              <FavoriteBorderRounded sx={{ fontSize: 20 }} />
              <ChatRounded sx={{ fontSize: 20 }} />
              <SendRounded sx={{ fontSize: 20 }} />
            </Stack>

            {/* Comment */}
            <Box
              sx={{
                mt: 1.25,
                p: 1.25,
                borderRadius: 2,
                bgcolor: "action.hover",
              }}
            >
              <Typography
                sx={{
                  fontSize: 10,
                  fontWeight: 700,
                }}
              >
                کاربر
              </Typography>

              <Typography
                sx={{
                  mt: 0.5,
                  fontSize: 11,
                  lineHeight: 1.8,
                }}
              >
                {selectedRule?.trigger || "کامنت کاربر"}
              </Typography>
            </Box>

            {/* Automatic Reply */}
            <Box
              sx={{
                mt: 1,
                mr: 2,
                p: 1.25,
                borderRadius: 2,
                bgcolor: selectedRule?.active
                  ? "primary.main"
                  : "action.selected",
                color: selectedRule?.active
                  ? "primary.contrastText"
                  : "text.secondary",
                opacity: selectedRule?.active ? 1 : 0.65,
              }}
            >
              <Typography
                sx={{
                  fontSize: 10,
                  fontWeight: 700,
                }}
              >
                پاسخ خودکار
              </Typography>

              <Typography
                sx={{
                  mt: 0.5,
                  fontSize: 11,
                  lineHeight: 1.9,
                  whiteSpace: "pre-line",
                }}
              >
                {selectedRule?.response || ""}
              </Typography>
            </Box>

            {!selectedRule?.active && (
              <Typography
                sx={{
                  mt: 1,
                  textAlign: "center",
                  fontSize: 10,
                  color: "text.secondary",
                }}
              >
                این قانون غیرفعال است
              </Typography>
            )}
          </Box>
        </Box>
      </MobilePreview>
    </Box>
  );
};

export default AutomaticCommentPreview;
