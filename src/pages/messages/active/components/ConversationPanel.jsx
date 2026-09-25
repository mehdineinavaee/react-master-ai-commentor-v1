import { Box, Divider, Typography } from "@mui/material";
import MessageComposer from "./MessageComposer";
const ConversationPanel = ({
  conversation,
  message,
  messageInputRef,
  emojiAnchor,
  onMessageChange,
  onOpenEmoji,
  onCloseEmoji,
  onEmojiSelect,
}) => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
      {/* Header */}
      <Box sx={{ px: { xs: 2, sm: 2.5 }, py: 2 }}>
        <Typography
          variant="subtitle1"
          fontWeight={700}
          sx={{ direction: "rtl", textAlign: "left" }}
        >
          {conversation?.username}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          گفتگو
        </Typography>
      </Box>
      <Divider /> {/* Messages */}
      <Box sx={{ flex: 1, p: { xs: 2, sm: 3 }, bgcolor: "action.hover" }}>
        <Box sx={{ display: "flex", justifyContent: "flex-start" }}>
          <Typography
            variant="body2"
            sx={{
              bgcolor: "background.paper",
              px: 2,
              py: 1.5,
              borderRadius: 2.5,
              maxWidth: 500,
              lineHeight: 1.8,
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            {conversation?.message}
          </Typography>
        </Box>
      </Box>
      <Divider />
      <MessageComposer
        message={message}
        messageInputRef={messageInputRef}
        emojiAnchor={emojiAnchor}
        onMessageChange={onMessageChange}
        onOpenEmoji={onOpenEmoji}
        onCloseEmoji={onCloseEmoji}
        onEmojiSelect={onEmojiSelect}
      />
    </Box>
  );
};
export default ConversationPanel;
