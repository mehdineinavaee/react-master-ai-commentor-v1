import { useRef, useState } from "react";

import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Popover,
  Select,
  Stack,
  Switch,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  AutoAwesomeRounded,
  FavoriteRounded,
  MoreHorizRounded,
  ReplyRounded,
  SendRounded,
  SaveRounded,
  EmojiEmotionsRounded,
} from "@mui/icons-material";

import EmojiPicker from "emoji-picker-react";

import PageHeader from "../../../components/PageHeader";
import MobilePreview from "../../../components/MobilePreview";

const AutomationStory = () => {
  const [active, setActive] = useState(true);
  const [actionType, setActionType] = useState("reply");
  const [response, setResponse] = useState(
    "سلام 👋\nممنون که استوری ما رو دیدید.\nچطور می‌تونیم کمکتون کنیم؟",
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
        title="اتوماسیون استوری"
        description="مدیریت واکنش و پاسخ خودکار به استوری‌ها"
        icon={AutoAwesomeRounded}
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
              <Box>
                <Typography variant="h6" fontWeight={700}>
                  تنظیمات استوری
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.75 }}
                >
                  نوع واکنش و پیام پاسخ خودکار به استوری را تنظیم کنید.
                </Typography>
              </Box>

              <Divider />

              <FormControl fullWidth>
                <InputLabel id="story-action-label">نوع واکنش</InputLabel>

                <Select
                  labelId="story-action-label"
                  value={actionType}
                  label="نوع واکنش"
                  onChange={(event) => setActionType(event.target.value)}
                >
                  <MenuItem value="reply">پاسخ به استوری</MenuItem>

                  <MenuItem value="reaction">واکنش</MenuItem>
                </Select>
              </FormControl>

              {/* Response */}
              <Box sx={{ position: "relative" }}>
                <TextField
                  inputRef={responseInputRef}
                  label="پیام پاسخ"
                  multiline
                  minRows={4}
                  fullWidth
                  placeholder="متن پاسخ خودکار به استوری را وارد کنید..."
                  value={response}
                  onChange={(event) => setResponse(event.target.value)}
                  disabled={actionType !== "reply"}
                  sx={{
                    "& .MuiInputBase-input": {
                      paddingBottom: 5,
                    },
                  }}
                />

                <Tooltip title="افزودن ایموجی">
                  <span>
                    <IconButton
                      size="small"
                      disabled={actionType !== "reply"}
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
                  </span>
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
                      فعال بودن اتوماسیون
                    </Typography>

                    <Typography variant="caption" color="text.secondary">
                      پاسخ خودکار به استوری‌ها فعال باشد
                    </Typography>
                  </Box>

                  <Switch
                    checked={active}
                    onChange={(event) => setActive(event.target.checked)}
                  />
                </Box>
              </Box>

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
                bgcolor: "common.black",
                color: "common.white",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Story background */}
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
                        2 ساعت پیش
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
        </Box>
      </Box>
    </Box>
  );
};

export default AutomationStory;
