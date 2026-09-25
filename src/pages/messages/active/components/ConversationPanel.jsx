import { Box, Divider, Typography } from "@mui/material";
import MessageComposer from "./MessageComposer";

const ConversationPanel = ({
  conversation,
  messages,
  loading,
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
  const username =
    conversation?.participant_username ||
    conversation?.participant_name ||
    "کاربر";

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
      }}
    >
      {/* Header */}
      <Box
        sx={{
          px: { xs: 2, sm: 2.5 },
          py: 2,
        }}
      >
        <Typography
          variant="subtitle1"
          fontWeight={700}
          sx={{
            direction: "rtl",
            textAlign: "left",
          }}
        >
          @{username.replace(/^@/, "")}
        </Typography>

        <Typography variant="caption" color="text.secondary">
          گفتگو
        </Typography>
      </Box>

      <Divider />

      {/* Messages */}
      <Box
        sx={{
          flex: 1,
          p: { xs: 2, sm: 3 },
          bgcolor: "action.hover",
          overflowY: "auto",
          minHeight: 0,
        }}
      >
        {loading ? (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ textAlign: "center", py: 3 }}
          >
            در حال دریافت پیام‌ها...
          </Typography>
        ) : messages.length === 0 ? (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ textAlign: "center", py: 3 }}
          >
            هنوز پیامی وجود ندارد.
          </Typography>
        ) : (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 1.5,
            }}
          >
            {messages.map((item) => {
              const isOutgoing = item.direction === "outgoing";

              return (
                <Box
                  key={item.id}
                  sx={{
                    display: "flex",
                    justifyContent: isOutgoing ? "flex-end" : "flex-start",
                  }}
                >
                  <Box
                    sx={{
                      maxWidth: "75%",
                      px: 2,
                      py: 1.25,
                      borderRadius: 2.5,
                      bgcolor: isOutgoing ? "primary.main" : "background.paper",
                      color: isOutgoing
                        ? "primary.contrastText"
                        : "text.primary",
                      border: isOutgoing ? "none" : "1px solid",
                      borderColor: "divider",
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        lineHeight: 1.8,
                        whiteSpace: "pre-wrap",
                        wordBreak: "break-word",
                      }}
                    >
                      {item.body || `[${item.type}]`}
                    </Typography>

                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "flex-end",
                        alignItems: "center",
                        gap: 0.75,
                        mt: 0.5,
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{
                          opacity: 0.65,
                          fontSize: "0.68rem",
                        }}
                      >
                        {item.status}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              );
            })}
          </Box>
        )}
      </Box>

      <Divider />

      {/* Composer */}
      <MessageComposer
        message={message}
        sending={sending}
        messageInputRef={messageInputRef}
        emojiAnchor={emojiAnchor}
        onMessageChange={onMessageChange}
        onSendMessage={onSendMessage}
        onOpenEmoji={onOpenEmoji}
        onCloseEmoji={onCloseEmoji}
        onEmojiSelect={onEmojiSelect}
      />
    </Box>
  );
};

export default ConversationPanel;
