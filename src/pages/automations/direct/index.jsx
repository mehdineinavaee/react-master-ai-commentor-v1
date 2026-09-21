import { useState } from "react";

import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";

import {
  MessageRounded,
  MoreHorizRounded,
  SaveRounded,
  SendRounded,
  CallRounded,
  VideocamRounded,
  InfoOutlined,
  AddRounded,
  MicRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import MobilePreview from "../../../components/MobilePreview";

const AutomationDirect = () => {
  const [active, setActive] = useState(true);

  const [triggerWords, setTriggerWords] = useState("سلام، قیمت، خرید");

  const [response, setResponse] = useState(
    "سلام 👋\nخیلی خوشحالیم که پیام دادید.\nچطور می‌توانیم کمکتان کنیم؟",
  );

  return (
    <Box>
      <PageHeader
        title="اتوماسیون دایرکت"
        description="مدیریت پاسخ خودکار به پیام‌های دایرکت"
        icon={MessageRounded}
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
        {/* =====================================================
            FORM
        ====================================================== */}

        <Card
          sx={{
            width: "100%",
            borderRadius: 3,
            border: "1px solid",
            borderColor: "divider",
            boxShadow: "none",
            overflow: "hidden",
          }}
        >
          <CardContent
            sx={{
              p: {
                xs: 2.5,
                sm: 3,
                md: 4,
              },
            }}
          >
            <Stack spacing={3}>
              {/* Header */}

              <Box>
                <Typography variant="h6" fontWeight={700}>
                  تنظیمات پاسخ خودکار
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    mt: 0.75,
                  }}
                >
                  کلمات فعال‌کننده و متن پاسخ خودکار دایرکت را تنظیم کنید.
                </Typography>
              </Box>

              <Divider />

              {/* Status */}

              <Box
                sx={{
                  px: 2,
                  py: 1.5,
                  borderRadius: 2.5,
                  bgcolor: "action.hover",
                  border: "1px solid",
                  borderColor: "divider",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 2,
                  }}
                >
                  <Box>
                    <Typography variant="body2" fontWeight={700}>
                      پاسخ خودکار
                    </Typography>

                    <Typography variant="caption" color="text.secondary">
                      فعال‌سازی پاسخ خودکار دایرکت
                    </Typography>
                  </Box>

                  <Switch
                    checked={active}
                    onChange={(event) => setActive(event.target.checked)}
                  />
                </Box>
              </Box>

              {/* Trigger Words */}

              <TextField
                label="کلمات فعال‌کننده"
                placeholder="سلام، قیمت، خرید"
                helperText="کلمات را با کاما از یکدیگر جدا کنید."
                fullWidth
                value={triggerWords}
                onChange={(event) => setTriggerWords(event.target.value)}
              />

              {/* Response */}

              <TextField
                label="متن پاسخ"
                multiline
                minRows={5}
                fullWidth
                placeholder="متن پاسخ خودکار را وارد کنید..."
                value={response}
                onChange={(event) => setResponse(event.target.value)}
              />

              {/* Action */}

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  pt: 1,
                }}
              >
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<SaveRounded />}
                  sx={{
                    borderRadius: 2.5,
                    px: 2.5,
                    fontWeight: 600,
                    boxShadow: "none",

                    "&:hover": {
                      boxShadow: "none",
                    },
                  }}
                >
                  ذخیره تنظیمات
                </Button>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        {/* =====================================================
            MOBILE PREVIEW
        ====================================================== */}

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
          <MobilePreview width={320} height={650}>
            {/* =================================================
                STATUS BAR
            ================================================== */}

            <Box
              sx={{
                height: 42,
                px: 2.5,
                pt: 1.5,

                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",

                direction: "ltr",
              }}
            >
              <Typography
                sx={{
                  fontSize: 11,
                  fontWeight: 700,
                }}
              >
                9:41
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.75,
                }}
              >
                <Box
                  sx={{
                    width: 13,
                    height: 7,
                    border: "1px solid",
                    borderColor: "text.primary",
                    borderRadius: 1,
                  }}
                />

                <Box
                  sx={{
                    width: 14,
                    height: 7,
                    borderRadius: 1,
                    bgcolor: "text.primary",
                  }}
                />
              </Box>
            </Box>

            {/* =================================================
                DIRECT HEADER
            ================================================== */}

            <Box
              sx={{
                minHeight: 52,
                px: 1.5,

                display: "flex",
                alignItems: "center",
                gap: 1,

                borderBottom: "1px solid",
                borderColor: "divider",
              }}
            >
              <Avatar
                sx={{
                  width: 34,
                  height: 34,
                  fontSize: 12,
                  fontWeight: 700,
                  bgcolor: "primary.main",
                }}
              >
                M
              </Avatar>

              <Box
                sx={{
                  flex: 1,
                  minWidth: 0,
                }}
              >
                <Typography
                  noWrap
                  sx={{
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  My Business
                </Typography>

                <Typography
                  noWrap
                  sx={{
                    fontSize: 9,
                    color: active ? "success.main" : "text.secondary",
                  }}
                >
                  {active ? "فعال" : "غیرفعال"}
                </Typography>
              </Box>

              <CallRounded
                sx={{
                  fontSize: 19,
                }}
              />

              <VideocamRounded
                sx={{
                  fontSize: 19,
                }}
              />

              <InfoOutlined
                sx={{
                  fontSize: 19,
                }}
              />
            </Box>

            {/* =================================================
                CHAT AREA
            ================================================== */}

            <Box
              sx={{
                flex: 1,
                minHeight: 0,

                px: 1.5,
                py: 2,

                overflow: "hidden",

                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Date */}

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  mb: 2,
                }}
              >
                <Typography
                  sx={{
                    px: 1.25,
                    py: 0.5,

                    borderRadius: 2,

                    bgcolor: "action.hover",

                    fontSize: 8,
                    color: "text.secondary",
                  }}
                >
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
                    maxWidth: "72%",

                    px: 1.5,
                    py: 1,

                    borderRadius: "16px 16px 16px 4px",

                    bgcolor: "action.hover",

                    border: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 10,
                      lineHeight: 1.8,
                    }}
                  >
                    سلام، قیمت محصول چنده؟
                  </Typography>
                </Box>
              </Box>

              {/* Automatic Response */}

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "flex-end",
                  mb: 1,
                }}
              >
                <Box
                  sx={{
                    maxWidth: "78%",

                    px: 1.5,
                    py: 1.25,

                    borderRadius: "16px 16px 4px 16px",

                    bgcolor: "primary.main",
                    color: "primary.contrastText",

                    opacity: active ? 1 : 0.5,

                    transition: "all 0.2s ease",
                  }}
                >
                  {response ? (
                    response.split("\n").map((line, index) => (
                      <Typography
                        key={index}
                        sx={{
                          fontSize: 10,
                          lineHeight: 1.8,
                          whiteSpace: "pre-wrap",
                        }}
                      >
                        {line || "\u00A0"}
                      </Typography>
                    ))
                  ) : (
                    <Typography
                      sx={{
                        fontSize: 10,
                        opacity: 0.7,
                      }}
                    >
                      متن پاسخ خودکار...
                    </Typography>
                  )}
                </Box>
              </Box>

              {/* Trigger */}

              <Box
                sx={{
                  mt: "auto",
                  pt: 2,
                }}
              >
                <Typography
                  sx={{
                    fontSize: 8,
                    color: "text.secondary",
                    textAlign: "center",
                    mb: 0.75,
                  }}
                >
                  کلمات فعال‌کننده
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    gap: 0.5,
                    flexWrap: "wrap",
                  }}
                >
                  {triggerWords
                    .split(",")
                    .map((word) => word.trim())
                    .filter(Boolean)
                    .slice(0, 4)
                    .map((word, index) => (
                      <Box
                        key={`${word}-${index}`}
                        sx={{
                          px: 1,
                          py: 0.4,

                          borderRadius: 2,

                          bgcolor: "action.hover",

                          fontSize: 8,
                          color: "text.secondary",
                        }}
                      >
                        {word}
                      </Box>
                    ))}
                </Box>
              </Box>
            </Box>

            {/* =================================================
                MESSAGE INPUT
            ================================================== */}

            <Box
              sx={{
                px: 1.25,
                py: 1,

                display: "flex",
                alignItems: "center",
                gap: 0.75,

                borderTop: "1px solid",
                borderColor: "divider",
              }}
            >
              <Box
                sx={{
                  width: 25,
                  height: 25,

                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",

                  borderRadius: "50%",

                  bgcolor: "action.hover",
                }}
              >
                <AddRounded
                  sx={{
                    fontSize: 16,
                  }}
                />
              </Box>

              <Box
                sx={{
                  flex: 1,

                  px: 1.25,
                  py: 0.8,

                  borderRadius: 4,

                  border: "1px solid",
                  borderColor: "divider",
                }}
              >
                <Typography
                  sx={{
                    fontSize: 9,
                    color: "text.secondary",
                  }}
                >
                  پیام...
                </Typography>
              </Box>

              <MicRounded
                sx={{
                  fontSize: 18,
                }}
              />

              <SendRounded
                sx={{
                  fontSize: 18,
                  color: "primary.main",
                }}
              />
            </Box>
          </MobilePreview>
        </Box>
      </Box>
    </Box>
  );
};

export default AutomationDirect;
