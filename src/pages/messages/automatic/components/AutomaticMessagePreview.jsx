import { Avatar, Box, Chip, Typography } from "@mui/material";
import {
  DoneAllRounded,
  MessageRounded,
  MoreHorizRounded,
  SendRounded,
} from "@mui/icons-material";

import MobilePreview from "../../../../components/MobilePreview";

const getTriggerPreview = (message) => {
  if (!message) {
    return "";
  }

  if (message.triggerType === "welcome") {
    return "سلام، برای اولین بار پیام می‌دم.";
  }

  if (message.triggerType === "any") {
    return "سلام، وقتتون بخیر.";
  }

  if (message.trigger) {
    return `سلام، درباره ${message.trigger} سوال دارم.`;
  }

  return "سلام، وقتتون بخیر.";
};

const AutomaticMessagePreview = ({ selectedMessage }) => {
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
      {" "}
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
          {/* Direct Header */}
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
                  width: 36,
                  height: 36,
                  bgcolor: "primary.main",
                  fontSize: 14,
                }}
              >
                M{" "}
              </Avatar>

              <Box>
                <Typography variant="body2" fontWeight={700}>
                  My Business
                </Typography>

                <Typography variant="caption" color="text.secondary">
                  آنلاین
                </Typography>
              </Box>
            </Box>

            <MoreHorizRounded fontSize="small" />
          </Box>

          {/* Empty State */}
          {!selectedMessage ? (
            <Box
              sx={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                px: 3,
              }}
            >
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  textAlign: "center",
                }}
              >
                یک پیام خودکار را برای مشاهده پیش‌نمایش انتخاب کنید.
              </Typography>
            </Box>
          ) : (
            <>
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

                {/* User */}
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
                      {getTriggerPreview(selectedMessage)}
                    </Typography>
                  </Box>
                </Box>

                {/* Trigger */}
                {selectedMessage.trigger && (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      my: 1.5,
                    }}
                  >
                    <Chip
                      icon={<MessageRounded />}
                      label={selectedMessage.trigger}
                      size="small"
                      variant="outlined"
                      sx={{
                        borderRadius: 2,
                        fontSize: 11,
                      }}
                    />
                  </Box>
                )}

                {/* Automatic Message */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    mb: 1,
                  }}
                >
                  <Box
                    sx={{
                      maxWidth: "84%",
                      p: 1.25,
                      borderRadius: 2.5,
                      bgcolor: "primary.main",
                      color: "primary.contrastText",
                      opacity: selectedMessage.active ? 1 : 0.45,
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        lineHeight: 1.8,
                        whiteSpace: "pre-line",
                      }}
                    >
                      {selectedMessage.response ||
                        "متن پاسخ هنوز تنظیم نشده است."}
                    </Typography>

                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "flex-end",
                        gap: 0.5,
                        mt: 0.5,
                        opacity: 0.7,
                      }}
                    >
                      <Typography variant="caption">9:41</Typography>

                      <DoneAllRounded
                        sx={{
                          fontSize: 14,
                        }}
                      />
                    </Box>
                  </Box>
                </Box>

                {!selectedMessage.active && (
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{
                      display: "block",
                      textAlign: "center",
                      mt: 1.5,
                    }}
                  >
                    این پیام غیرفعال است
                  </Typography>
                )}
              </Box>

              {/* Input */}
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
                    border: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  <Typography variant="caption" color="text.secondary">
                    پیام...
                  </Typography>
                </Box>

                <SendRounded fontSize="small" color="primary" />
              </Box>
            </>
          )}
        </Box>
      </MobilePreview>
    </Box>
  );
};

export default AutomaticMessagePreview;
