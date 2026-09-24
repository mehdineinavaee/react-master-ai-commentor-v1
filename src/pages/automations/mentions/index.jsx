import { useRef, useState } from "react";

import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  IconButton,
  Popover,
  Stack,
  Switch,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  AlternateEmailRounded,
  FavoriteBorderRounded,
  MoreHorizRounded,
  SendRounded,
  SaveRounded,
  EmojiEmotionsRounded,
} from "@mui/icons-material";

import EmojiPicker from "emoji-picker-react";

import PageHeader from "../../../components/PageHeader";
import MobilePreview from "../../../components/MobilePreview";

const AutomationMentions = () => {
  const [active, setActive] = useState(true);

  const [response, setResponse] = useState(
    "سلام 👋\nممنون که ما رو در استوری خودتون منشن کردید.\nخوشحالیم که همراه ما هستید ❤️",
  );

  const [emojiAnchor, setEmojiAnchor] = useState(null);

  const responseInputRef = useRef(null);

  const handleOpenEmoji = (event) => {
    setEmojiAnchor(event.currentTarget);
  };

  const handleCloseEmoji = () => {
    setEmojiAnchor(null);
  };

  const handleEmojiSelect = (emojiData) => {
    const emoji = emojiData.emoji;
    const input = responseInputRef.current;

    if (!input) {
      setResponse((current) => current + emoji);
      return;
    }

    const start = input.selectionStart ?? response.length;
    const end = input.selectionEnd ?? response.length;

    const newValue = response.slice(0, start) + emoji + response.slice(end);

    setResponse(newValue);

    handleCloseEmoji();

    requestAnimationFrame(() => {
      const newCursorPosition = start + emoji.length;

      input.focus();

      input.setSelectionRange(newCursorPosition, newCursorPosition);
    });
  };

  return (
    <Box>
      <PageHeader
        title="مدیریت منشن‌ها"
        description="پاسخ خودکار به منشن‌های کاربران"
        icon={AlternateEmailRounded}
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
            maxWidth: 850,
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
                  تنظیمات منشن
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.75 }}
                >
                  نحوه پاسخ خودکار به منشن‌های کاربران را تنظیم کنید.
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
                      فعال‌سازی منشن
                    </Typography>

                    <Typography variant="caption" color="text.secondary">
                      هنگام منشن شدن، پاسخ خودکار ارسال شود
                    </Typography>
                  </Box>

                  <Switch
                    checked={active}
                    onChange={(event) => setActive(event.target.checked)}
                  />
                </Box>
              </Box>

              {/* Response */}
              <Box sx={{ position: "relative" }}>
                <TextField
                  inputRef={responseInputRef}
                  label="متن پاسخ"
                  multiline
                  minRows={4}
                  fullWidth
                  placeholder="متن پاسخ خودکار به منشن را وارد کنید..."
                  value={response}
                  onChange={(event) => setResponse(event.target.value)}
                  sx={{
                    "& .MuiInputBase-input": {
                      paddingBottom: 5,
                    },
                  }}
                />

                <Tooltip title="افزودن ایموجی">
                  <IconButton
                    size="small"
                    onClick={handleOpenEmoji}
                    sx={{
                      position: "absolute",
                      right: 10,
                      bottom: 10,
                      color: "text.secondary",
                      bgcolor: "background.paper",
                      "&:hover": {
                        color: "primary.main",
                        bgcolor: "action.hover",
                      },
                    }}
                  >
                    <EmojiEmotionsRounded fontSize="small" />
                  </IconButton>
                </Tooltip>

                <Popover
                  open={Boolean(emojiAnchor)}
                  anchorEl={emojiAnchor}
                  onClose={handleCloseEmoji}
                  anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "left",
                  }}
                  transformOrigin={{
                    vertical: "bottom",
                    horizontal: "left",
                  }}
                  slotProps={{
                    paper: {
                      sx: {
                        mt: 1,
                        borderRadius: 2.5,
                        overflow: "hidden",
                      },
                    },
                  }}
                >
                  <EmojiPicker
                    onEmojiClick={handleEmojiSelect}
                    width={320}
                    height={400}
                    searchPlaceholder="جستجوی ایموجی..."
                    previewConfig={{
                      showPreview: false,
                    }}
                  />
                </Popover>
              </Box>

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
        </Box>
      </Box>
    </Box>
  );
};

export default AutomationMentions;
