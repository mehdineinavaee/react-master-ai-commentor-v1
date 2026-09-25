import {
  Box,
  IconButton,
  Popover,
  Stack,
  TextField,
  Tooltip,
} from "@mui/material";
import { EmojiEmotionsRounded, SendRounded } from "@mui/icons-material";
import EmojiPickerButton from "../../../../components/EmojiPicker";

const MessageComposer = ({
  message,
  sending,
  messageInputRef,
  emojiAnchor,
  onMessageChange,
  onSendMessage,
  onOpenEmoji,
  onCloseEmoji,
  onEmojiSelect,
}) => {
  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      onSendMessage();
    }
  };

  return (
    <Box sx={{ p: { xs: 1.5, sm: 2 } }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
        <Box sx={{ position: "relative", flex: 1 }}>
          <TextField
            inputRef={messageInputRef}
            fullWidth
            size="small"
            placeholder="پیام خود را بنویسید..."
            value={message}
            onChange={(event) => onMessageChange(event.target.value)}
            onKeyDown={handleKeyDown}
            disabled={sending}
            slotProps={{
              htmlInput: {
                dir: "rtl",
              },
            }}
          />

          <Tooltip title="افزودن ایموجی">
            <IconButton
              size="small"
              onClick={onOpenEmoji}
              disabled={sending}
              sx={{
                position: "absolute",
                right: 6,
                top: "50%",
                transform: "translateY(-50%)",
                color: "text.secondary",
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
                  mb: 1,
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

        <IconButton
          color="primary"
          onClick={onSendMessage}
          disabled={sending || !message.trim()}
          sx={{
            width: 42,
            height: 42,
            flexShrink: 0,
            borderRadius: 2,
            bgcolor: "primary.main",
            color: "primary.contrastText",

            "&:hover": {
              bgcolor: "primary.dark",
            },

            "&.Mui-disabled": {
              bgcolor: "action.disabledBackground",
              color: "action.disabled",
            },
          }}
        >
          <SendRounded fontSize="small" />
        </IconButton>
      </Stack>
    </Box>
  );
};

export default MessageComposer;
