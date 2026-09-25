import { useEffect, useRef, useState } from "react";
import { Box, Card } from "@mui/material";
import { MessageRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import ConversationList from "./components/ConversationList";
import ConversationPanel from "./components/ConversationPanel";

import useServices from "../../../utils/useServices";
import echo from "../../../lib/echo";

const ActiveMessages = () => {
  const { getMethod, postMethod } = useServices();

  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);

  const [message, setMessage] = useState("");
  const [emojiAnchor, setEmojiAnchor] = useState(null);

  const [loadingConversations, setLoadingConversations] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [sending, setSending] = useState(false);

  const messageInputRef = useRef(null);

  // --------------------------------------------------
  // Load conversations
  // --------------------------------------------------

  useEffect(() => {
    const loadConversations = async () => {
      try {
        setLoadingConversations(true);

        const response = await getMethod("/instagram/conversations");

        const data = Array.isArray(response?.data?.data?.data)
          ? response.data.data.data
          : [];

        setConversations(data);

        if (data.length > 0) {
          setSelectedConversation(data[0]);
        }
      } catch (error) {
        console.error("Failed to load conversations:", error);
      } finally {
        setLoadingConversations(false);
      }
    };

    loadConversations();
  }, [getMethod]);

  // --------------------------------------------------
  // Load messages when conversation changes
  // --------------------------------------------------

  useEffect(() => {
    if (!selectedConversation?.id) {
      setMessages([]);
      return;
    }

    const loadMessages = async () => {
      if (!selectedConversation?.id) return;

      try {
        setLoadingMessages(true);

        const response = await getMethod(
          `/instagram/conversations/${selectedConversation.id}/messages`,
        );

        const data = Array.isArray(response?.data?.data?.data)
          ? response.data.data.data
          : Array.isArray(response?.data?.data)
            ? response.data.data
            : [];

        setMessages(data);
      } catch (error) {
        console.error("Failed to load messages:", error);
        setMessages([]);
      } finally {
        setLoadingMessages(false);
      }
    };

    loadMessages();
  }, [selectedConversation?.id, getMethod]);

  // --------------------------------------------------
  // Reverb
  // --------------------------------------------------

  useEffect(() => {
    if (!selectedConversation?.id) {
      return;
    }

    const conversationId = selectedConversation.id;
    const channelName = `instagram.conversation.${conversationId}`;

    const channel = echo.private(channelName);

    channel.subscribed(() => {
      console.log(`Reverb: subscribed to conversation ${conversationId}`);
    });

    channel.error((error) => {
      console.error(
        `Reverb: failed to subscribe to conversation ${conversationId}`,
        error,
      );
    });

    channel.listen(".message.received", (event) => {
      const incomingMessage = event.message;

      if (!incomingMessage?.id) {
        return;
      }

      if (incomingMessage.conversation_id === conversationId) {
        setMessages((prev) => {
          const exists = prev.some(
            (message) => message.id === incomingMessage.id,
          );

          if (exists) {
            return prev;
          }

          return [...prev, incomingMessage];
        });
      }

      setConversations((prev) => {
        const conversationIndex = prev.findIndex(
          (conversation) => conversation.id === incomingMessage.conversation_id,
        );

        if (conversationIndex === -1) {
          return prev;
        }

        const conversation = prev[conversationIndex];

        const updatedConversation = {
          ...conversation,
          last_message_preview:
            incomingMessage.body ?? `[${incomingMessage.type ?? "text"}]`,
          last_message_at: incomingMessage.sent_at,
          unread_count:
            conversation.id === conversationId
              ? 0
              : (conversation.unread_count ?? 0) + 1,
        };

        return [
          updatedConversation,
          ...prev.filter((_, index) => index !== conversationIndex),
        ];
      });
    });

    return () => {
      echo.leave(channelName);
    };
  }, [selectedConversation?.id]);

  // --------------------------------------------------
  // Select conversation
  // --------------------------------------------------

  const handleSelectConversation = (conversation) => {
    setSelectedConversation(conversation);
    setMessage("");
  };

  // --------------------------------------------------
  // Send message
  // --------------------------------------------------

  const handleSendMessage = async () => {
    const value = message.trim();

    if (!value || !selectedConversation?.id || sending) {
      return;
    }

    try {
      setSending(true);

      const response = await postMethod(
        `/instagram/conversations/${selectedConversation.id}/messages`,
        {
          message: value,
        },
      );

      const createdMessage =
        response?.data?.data?.message ?? response?.data?.message ?? null;

      if (createdMessage) {
        setMessages((currentMessages) => {
          const exists = currentMessages.some(
            (item) => item.id === createdMessage.id,
          );

          if (exists) {
            return currentMessages;
          }

          return [...currentMessages, createdMessage];
        });
      }

      setMessage("");
    } catch (error) {
      console.error("Failed to send message:", error);
    } finally {
      setSending(false);
    }
  };

  // --------------------------------------------------
  // Emoji
  // --------------------------------------------------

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
            selectedConversation={selectedConversation}
            onSelect={handleSelectConversation}
            loading={loadingConversations}
          />

          <ConversationPanel
            conversation={selectedConversation}
            messages={messages}
            loading={loadingMessages}
            message={message}
            sending={sending}
            messageInputRef={messageInputRef}
            emojiAnchor={emojiAnchor}
            onMessageChange={setMessage}
            onSendMessage={handleSendMessage}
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
