import { Avatar, Box, Chip, Typography } from "@mui/material";

import {
  ChatRounded,
  FavoriteBorderRounded,
  MoreHorizRounded,
  SendRounded,
} from "@mui/icons-material";

import MobilePreview from "../../../../components/MobilePreview";

const CommentAutomationPreview = ({ selectedRule }) => {
  if (!selectedRule) {
    return null;
  }

  return (
    <MobilePreview>
      <Box
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          bgcolor: "background.default",
        }}
      >
        {/* Instagram Header */}
        <Box
          dir="rtl"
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
                width: 34,
                height: 34,
                bgcolor: "primary.main",
                fontSize: 14,
              }}
            >
              M
            </Avatar>

            <Box>
              <Typography variant="body2" fontWeight={700}>
                My Business
              </Typography>

              <Typography variant="caption" color="text.secondary">
                پست‌ها
              </Typography>
            </Box>
          </Box>

          <MoreHorizRounded fontSize="small" />
        </Box>

        {/* Post */}
        <Box
          sx={{
            flex: 1,
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              px: 1.5,
              pt: 1.5,
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Avatar
              sx={{
                width: 32,
                height: 32,
                bgcolor: "secondary.main",
                fontSize: 13,
              }}
            >
              M
            </Avatar>

            <Typography variant="caption" fontWeight={700}>
              my_business
            </Typography>
          </Box>

          <Box
            dir="rtl"
            sx={{
              mx: 1.5,
              mt: 1.5,
              height: 175,
              borderRadius: 2,
              bgcolor: "action.hover",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            <Typography variant="h6" fontWeight={800} color="text.secondary">
              محصول جدید
            </Typography>
          </Box>

          <Box
            sx={{
              px: 1.5,
              py: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.25,
              }}
            >
              <FavoriteBorderRounded fontSize="small" />
              <ChatRounded fontSize="small" />
              <SendRounded fontSize="small" />
            </Box>

            <Typography dir="rtl" variant="caption" color="text.secondary">
              123 پسند
            </Typography>
          </Box>

          {/* Comment */}
          <Box
            sx={{
              px: 1.5,
              pt: 0.5,
            }}
          >
            <Typography variant="caption" fontWeight={700}>
              ali_nazari
            </Typography>

            <Typography
              dir="rtl"
              variant="body2"
              sx={{
                mt: 0.5,
                lineHeight: 1.7,
              }}
            >
              سلام، قیمت محصول چنده؟
            </Typography>
          </Box>

          {/* Automation Reply */}
          <Box
            dir="rtl"
            sx={{
              mx: 1.5,
              mt: 1.5,
              p: 1.25,
              borderRadius: 2,
              bgcolor: "action.hover",
              border: "1px solid",
              borderColor: "divider",
              opacity: selectedRule.active ? 1 : 0.55,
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
              <ChatRounded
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
              {selectedRule.response}
            </Typography>
          </Box>

          <Box
            dir="rtl"
            sx={{
              px: 1.5,
              mt: 1.5,
              mb: 1,
              display: "flex",
              alignItems: "center",
              gap: 0.75,
              flexWrap: "wrap",
            }}
          >
            <Typography variant="caption" color="text.secondary">
              فعال با:
            </Typography>

            <Chip
              label={selectedRule.keyword}
              size="small"
              variant="outlined"
              sx={{
                height: 24,
                borderRadius: 1.5,
                fontSize: 11,
              }}
            />
          </Box>
        </Box>

        {/* Bottom Navigation */}
        <Box
          sx={{
            px: 1.5,
            py: 1,
            borderTop: "1px solid",
            borderColor: "divider",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
          }}
        >
          <Box
            sx={{
              width: 22,
              height: 22,
              fontSize: 9,
            }}
          />
        </Box>
      </Box>
    </MobilePreview>
  );
};

export default CommentAutomationPreview;
