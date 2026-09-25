import {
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

import { EmojiEmotionsRounded, SaveRounded } from "@mui/icons-material";

import EmojiPickerButton from "../../../../components/EmojiPicker";

const MentionAutomationForm = ({
  active,
  response,
  responseInputRef,
  emojiAnchor,
  onActiveChange,
  onResponseChange,
  onOpenEmoji,
  onCloseEmoji,
  onEmojiSelect,
}) => {
  return (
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
                onChange={(event) => onActiveChange(event.target.checked)}
              />
            </Box>
          </Box>

          <Box sx={{ position: "relative" }}>
            <TextField
              inputRef={responseInputRef}
              label="متن پاسخ"
              multiline
              minRows={4}
              fullWidth
              placeholder="متن پاسخ خودکار به منشن را وارد کنید..."
              value={response}
              onChange={(event) => onResponseChange(event.target.value)}
              sx={{
                "& .MuiInputBase-input": {
                  paddingBottom: 5,
                },
              }}
            />

            <Tooltip title="افزودن ایموجی">
              <IconButton
                size="small"
                onClick={onOpenEmoji}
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
              onClose={onCloseEmoji}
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
              <EmojiPickerButton
                anchorEl={emojiAnchor}
                onOpen={onOpenEmoji}
                onClose={onCloseEmoji}
                onEmojiSelect={onEmojiSelect}
              />
            </Popover>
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
  );
};

export default MentionAutomationForm;
