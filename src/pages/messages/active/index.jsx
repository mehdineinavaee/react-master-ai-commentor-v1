import { useRef, useState } from "react";
import { Box, Card } from "@mui/material";
import { MessageRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

import ConversationList from "./components/ConversationList";
import ConversationPanel from "./components/ConversationPanel";
import { conversations } from "./data/conversationsData";

const ActiveMessages = () => {
  const [message, setMessage] = useState("");
  const [emojiAnchor, setEmojiAnchor] = useState(null);
  const [selectedUsername, setSelectedUsername] = useState(
    conversations[0]?.username || "",
  );

  const messageInputRef = useRef(null);

  const selectedConversation =
    conversations.find(
      (conversation) => conversation.username === selectedUsername,
    ) || conversations[0];

  const handleSelectConversation = (username) => {
    setSelectedUsername(username);
  };

  const handleOpenEmoji = (event) => {
    setEmojiAnchor(event.currentTarget);
  };

  const handleCloseEmoji = () => {
    setEmojiAnchor(null);
  };

  const handleEmojiSelect = (emojiData) => {
    const emoji = emojiData.emoji;
    const input = messageInputRef.current;

    if (!input) {
      setMessage((current) => current + emoji);
      handleCloseEmoji();
      return;
    }

    const start = input.selectionStart ?? message.length;
    const end = input.selectionEnd ?? message.length;

    const newValue = message.slice(0, start) + emoji + message.slice(end);

    setMessage(newValue);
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
        title="گفتگوهای فعال"
        description="مشاهده و پاسخ به گفتگوهای جاری"
        icon={MessageRounded}
      />

      <Card
        sx={{
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          boxShadow: "none",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "280px 1fr",
            },
            minHeight: {
              xs: 600,
              md: 520,
            },
          }}
        >
          <ConversationList
            conversations={conversations}
            selectedUsername={selectedUsername}
            onSelect={handleSelectConversation}
          />

          <ConversationPanel
            conversation={selectedConversation}
            message={message}
            messageInputRef={messageInputRef}
            emojiAnchor={emojiAnchor}
            onMessageChange={setMessage}
            onOpenEmoji={handleOpenEmoji}
            onCloseEmoji={handleCloseEmoji}
            onEmojiSelect={handleEmojiSelect}
          />
        </Box>
      </Card>
    </Box>
  );
};

export default ActiveMessages;
