import {
  Instagram,
  MoreHorizRounded,
  PersonRounded,
} from "@mui/icons-material";

import { Box, Chip, Typography } from "@mui/material";

import MobilePreview from "../../../../components/MobilePreview";

const conditionLabels = {
  contains: "شامل عبارت",
  starts: "شروع با عبارت",
  exact: "عبارت دقیق",
};

const actionLabels = {
  reply: "ارسال پاسخ",
  hide: "مخفی کردن کامنت",
  delete: "حذف کامنت",
};

const CommentRulePreview = ({ condition, keyword, action, response }) => {
  const previewKeyword = keyword.trim() || "قیمت";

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
              <PersonRounded sx={{ fontSize: 17 }} />
            </Box>

            <Box
              sx={{
                flex: 1,
                minWidth: 0,
              }}
            >
              <Typography
                sx={{
                  fontSize: 10,
                  fontWeight: 700,
                  lineHeight: 1.4,
                }}
              >
                پیج اینستاگرام
              </Typography>

              <Typography
                sx={{
                  fontSize: 8,
                  color: "text.secondary",
                  lineHeight: 1.4,
                }}
              >
                پست جدید
              </Typography>
            </Box>

            <MoreHorizRounded
              sx={{
                fontSize: 18,
                color: "text.secondary",
              }}
            />
          </Box>

          {/* Post */}
          <Box
            sx={{
              width: "100%",
              aspectRatio: "1 / 1",
              bgcolor: "action.hover",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Instagram
              sx={{
                fontSize: 48,
                color: "text.disabled",
              }}
            />
          </Box>

          {/* Comment Section */}
          <Box
            sx={{
              px: 1.5,
              pt: 1.5,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "flex-start",
                gap: 1,
              }}
            >
              <Box
                sx={{
                  width: 25,
                  height: 25,
                  flexShrink: 0,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "action.selected",
                  color: "text.secondary",
                }}
              >
                <PersonRounded sx={{ fontSize: 14 }} />
              </Box>

              <Box
                sx={{
                  flex: 1,
                  minWidth: 0,
                }}
              >
                <Typography
                  component="span"
                  sx={{
                    fontSize: 9,
                    fontWeight: 700,
                    mr: 0.5,
                  }}
                >
                  user_example
                </Typography>

                <Typography
                  component="span"
                  sx={{
                    fontSize: 9,
                    lineHeight: 1.7,
                  }}
                >
                  {previewKeyword}
                </Typography>

                <Typography
                  sx={{
                    mt: 0.25,
                    fontSize: 7,
                    color: "text.disabled",
                  }}
                >
                  همین الان
                </Typography>
              </Box>
            </Box>

            {/* Rule */}
            <Box
              sx={{
                mt: 2,
                p: 1.25,
                borderRadius: 2,
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 1,
                  mb: 0.75,
                }}
              >
                <Typography
                  sx={{
                    fontSize: 8,
                    fontWeight: 700,
                  }}
                >
                  قانون فعال
                </Typography>

                <Chip
                  label={conditionLabels[condition]}
                  size="small"
                  sx={{
                    height: 20,
                    borderRadius: 1.5,
                    fontSize: 7,

                    "& .MuiChip-label": {
                      px: 0.7,
                    },
                  }}
                />
              </Box>

              <Typography
                sx={{
                  fontSize: 8,
                  color: "text.secondary",
                }}
              >
                اگر کامنت {conditionLabels[condition]} «{previewKeyword}» باشد:
              </Typography>

              <Typography
                sx={{
                  mt: 0.75,
                  fontSize: 8,
                  fontWeight: 600,
                  color: "primary.main",
                }}
              >
                {actionLabels[action]}
              </Typography>

              {action === "reply" && (
                <Box
                  sx={{
                    mt: 0.75,
                    p: 0.9,
                    borderRadius: 1.5,
                    bgcolor: "action.hover",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 8,
                      lineHeight: 1.7,
                      color: response.trim() ? "text.primary" : "text.disabled",
                    }}
                  >
                    {response.trim() ||
                      "متن پاسخ خودکار شما اینجا نمایش داده می‌شود..."}
                  </Typography>
                </Box>
              )}
            </Box>
          </Box>
        </Box>
      </MobilePreview>
    </Box>
  );
};

export default CommentRulePreview;
