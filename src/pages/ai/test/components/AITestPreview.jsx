import { Box, Typography } from "@mui/material";
import { SendRounded, SmartToyRounded } from "@mui/icons-material";

import MobilePreview from "../../../../components/MobilePreview";

const AITestPreview = ({ message, response, testing }) => {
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
              bgcolor: "background.paper",
              borderBottom: "1px solid",
              borderColor: "divider",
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

            <Box sx={{ flex: 1, minWidth: 0 }}>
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
                تست پاسخ‌گویی
              </Typography>
            </Box>
          </Box>

          {/* Conversation */}
          <Box
            sx={{
              flex: 1,
              px: 1.5,
              py: 2,
              display: "flex",
              flexDirection: "column",
              gap: 1.25,
              overflow: "hidden",
            }}
          >
            {message ? (
              <Box
                sx={{
                  alignSelf: "flex-start",
                  maxWidth: "85%",
                  px: 1.5,
                  py: 1.2,
                  borderRadius: "14px 14px 14px 4px",
                  bgcolor: "action.selected",
                }}
              >
                <Typography
                  sx={{
                    fontSize: 11,
                    lineHeight: 1.9,
                    whiteSpace: "pre-line",
                  }}
                >
                  {message}
                </Typography>
              </Box>
            ) : (
              <Box
                sx={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  px: 3,
                }}
              >
                <Typography
                  sx={{
                    fontSize: 11,
                    lineHeight: 1.9,
                    color: "text.disabled",
                  }}
                >
                  پیام خود را وارد کنید تا
                  <br />
                  پیش‌نمایش گفتگو نمایش داده شود.
                </Typography>
              </Box>
            )}

            {testing && (
              <Box
                sx={{
                  alignSelf: "flex-end",
                  maxWidth: "75%",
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
                    lineHeight: 1.8,
                  }}
                >
                  در حال پردازش پیام...
                </Typography>
              </Box>
            )}

            {response && !testing && (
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
                  {response}
                </Typography>
              </Box>
            )}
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
                bgcolor: "background.paper",
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Typography
                sx={{
                  flex: 1,
                  fontSize: 10,
                  color: message ? "text.primary" : "text.disabled",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {message || "پیام خود را بنویسید..."}
              </Typography>

              <SendRounded
                sx={{
                  fontSize: 17,
                  color: message ? "primary.main" : "text.disabled",
                }}
              />
            </Box>
          </Box>
        </Box>
      </MobilePreview>
    </Box>
  );
};

export default AITestPreview;
