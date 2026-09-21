import { useState } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import {
  PlayArrowRounded,
  SmartToyRounded,
  SendRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import MobilePreview from "../../../components/MobilePreview";

const AITest = () => {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");
  const [testing, setTesting] = useState(false);

  const handleTest = () => {
    const value = message.trim();

    if (!value || testing) return;

    setTesting(true);
    setResponse("");

    setTimeout(() => {
      setResponse(
        "این یک پاسخ آزمایشی از هوش مصنوعی است. در این قسمت می‌توانید رفتار مدل و Promptهای خود را آزمایش کنید.",
      );

      setTesting(false);
    }, 600);
  };

  return (
    <Box>
      <PageHeader
        title="تست هوش مصنوعی"
        description="محیط آزمایشی برای بررسی پاسخ‌های AI"
        icon={SmartToyRounded}
      />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(0, 850px) 340px",
          },
          gap: {
            xs: 3,
            lg: 5,
          },
          alignItems: "start",
        }}
      >
        {/* Form */}
        <Card
          sx={{
            maxWidth: 1000,
            borderRadius: 3,
            border: "1px solid",
            borderColor: "divider",
            boxShadow: "none",
            overflow: "hidden",
          }}
        >
          <CardContent sx={{ p: { xs: 2.5, sm: 3, md: 4 } }}>
            <Stack spacing={3}>
              <Box>
                <Typography variant="h6" fontWeight={700}>
                  پیام آزمایشی
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.5 }}
                >
                  یک پیام وارد کنید تا نحوه پاسخ‌گویی هوش مصنوعی را بررسی کنید.
                </Typography>
              </Box>

              <Divider />

              <TextField
                multiline
                minRows={5}
                fullWidth
                label="پیام ورودی"
                value={message}
                onChange={(event) => {
                  setMessage(event.target.value);
                  setResponse("");
                }}
                placeholder="پیام خود را برای تست وارد کنید..."
              />

              <Button
                variant="contained"
                size="large"
                startIcon={<PlayArrowRounded />}
                onClick={handleTest}
                disabled={!message.trim() || testing}
                sx={{
                  alignSelf: "flex-start",
                  borderRadius: 2.5,
                  px: 2.5,
                  fontWeight: 600,
                  boxShadow: "none",

                  "&:hover": {
                    boxShadow: "none",
                  },
                }}
              >
                {testing ? "در حال پردازش..." : "اجرای تست"}
              </Button>

              {response && (
                <>
                  <Divider />

                  <Box
                    sx={{
                      p: 2.5,
                      borderRadius: 2.5,
                      bgcolor: "action.hover",
                      border: "1px solid",
                      borderColor: "divider",
                    }}
                  >
                    <Typography variant="subtitle2" fontWeight={700}>
                      پاسخ AI
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        mt: 1,
                        lineHeight: 1.9,
                      }}
                    >
                      {response}
                    </Typography>
                  </Box>
                </>
              )}
            </Stack>
          </CardContent>
        </Card>

        {/* Mobile Preview */}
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
              sx={{
                height: "100%",
                bgcolor: "background.default",
                direction: "rtl",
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
                    minHeight: 40,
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
      </Box>
    </Box>
  );
};

export default AITest;
