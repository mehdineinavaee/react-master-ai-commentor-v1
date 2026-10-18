import { useEffect, useRef, useState } from "react";
import { Box, Card } from "@mui/material";
import { MessageRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import ConversationList from "./components/ConversationList";
import ConversationPanel from "./components/ConversationPanel";

import useServices from "../../../utils/useServices";
import echo from "../../../lib/echo";

const ActiveMessages = () => {
  const { getMethod, postMethod, uploadPostMethod } = useServices();

  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);

  const [messages, setMessages] = useState([]);

  const [instagramAccountIds, setInstagramAccountIds] = useState([]);

  const [message, setMessage] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [emojiAnchor, setEmojiAnchor] = useState(null);

  const [loadingConversations, setLoadingConversations] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [loadingMoreMessages, setLoadingMoreMessages] = useState(false);
  const [sending, setSending] = useState(false);

  const [messagesCurrentPage, setMessagesCurrentPage] = useState(1);
  const [messagesLastPage, setMessagesLastPage] = useState(1);

  /*

* ---
* Scroll Refs
* ---

*/

  const messagesScrollRef = useRef(null);
  const previousScrollHeightRef = useRef(null);
  const shouldScrollToBottomRef = useRef(false);

  const messageInputRef = useRef(null);

  /*

* ---
* Load Instagram accounts
* ---

*/

  useEffect(() => {
    const loadAccounts = async () => {
      try {
        const response = await getMethod("/instagram/accounts");

        const data = Array.isArray(response?.data?.data?.data)
          ? response.data.data.data
          : Array.isArray(response?.data?.data)
            ? response.data.data
            : [];

        const accountIds = [
          ...new Set(data.map((account) => account.id).filter(Boolean)),
        ];

        setInstagramAccountIds(accountIds);
      } catch (error) {
        console.error("Failed to load Instagram accounts:", error);

        setInstagramAccountIds([]);
      }
    };

    loadAccounts();
  }, [getMethod]);

  /*

* ---
* Load conversations
* ---

*/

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

  /*

* ---
* Load latest messages
* ---

*/

  useEffect(() => {
    if (!selectedConversation?.id) {
      setMessages([]);
      setMessagesCurrentPage(1);
      setMessagesLastPage(1);

      return;
    }

    const loadMessages = async () => {
      try {
        setLoadingMessages(true);

        setMessages([]);
        setMessagesCurrentPage(1);
        setMessagesLastPage(1);

        const response = await getMethod(
          `/instagram/conversations/${selectedConversation.id}/messages`,
        );

        const payload = response?.data?.data;

        const data = Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload)
            ? payload
            : [];

        /*
         * Backend:
         * newest -> oldest
         *
         * UI:
         * oldest -> newest
         */
        const orderedMessages = [...data].reverse();

        setMessages(orderedMessages);

        setMessagesCurrentPage(Number(payload?.current_page ?? 1));

        setMessagesLastPage(Number(payload?.last_page ?? 1));

        shouldScrollToBottomRef.current = true;
      } catch (error) {
        console.error("Failed to load messages:", error);

        setMessages([]);
        setMessagesCurrentPage(1);
        setMessagesLastPage(1);
      } finally {
        setLoadingMessages(false);
      }
    };

    loadMessages();
  }, [selectedConversation?.id, getMethod]);

  /*

* ---
* Load older messages
* ---

*/

  const loadMoreMessages = async () => {
    if (
      !selectedConversation?.id ||
      loadingMessages ||
      loadingMoreMessages ||
      messagesCurrentPage >= messagesLastPage
    ) {
      return;
    }

    const container = messagesScrollRef.current;

    if (container) {
      previousScrollHeightRef.current = container.scrollHeight;
    }

    const nextPage = messagesCurrentPage + 1;

    try {
      setLoadingMoreMessages(true);

      const response = await getMethod(
        `/instagram/conversations/${selectedConversation.id}/messages?page=${nextPage}`,
      );

      const payload = response?.data?.data;

      const data = Array.isArray(payload?.data) ? payload.data : [];

      /*
       * Backend:
       * newest -> oldest
       *
       * UI:
       * oldest -> newest
       */
      const olderMessages = [...data].reverse();

      setMessages((currentMessages) => {
        const existingIds = new Set(currentMessages.map((item) => item.id));

        const uniqueOlderMessages = olderMessages.filter(
          (item) => !existingIds.has(item.id),
        );

        return [...uniqueOlderMessages, ...currentMessages];
      });

      setMessagesCurrentPage(Number(payload?.current_page ?? nextPage));

      setMessagesLastPage(Number(payload?.last_page ?? messagesLastPage));
    } catch (error) {
      console.error("Failed to load older messages:", error);

      previousScrollHeightRef.current = null;
    } finally {
      setLoadingMoreMessages(false);
    }
  };

  /*

* ---
* Instagram account Reverb
* ---

*/

  useEffect(() => {
    if (!instagramAccountIds.length) {
      return;
    }

    const channelNames = [];

    instagramAccountIds.forEach((accountId) => {
      const channelName = `instagram.account.${accountId}`;

      channelNames.push(channelName);

      const channel = echo.private(channelName);

      channel.subscribed(() => {
        console.log(`Reverb: subscribed to Instagram account ${accountId}`);
      });

      channel.error((error) => {
        console.error(
          `Reverb: failed to subscribe to Instagram account ${accountId}`,
          error,
        );
      });

      /*
       * New conversation
       */

      channel.listen(".conversation.created", (event) => {
        const newConversation = event.conversation;

        if (!newConversation?.id) {
          return;
        }

        setConversations((prev) => {
          const exists = prev.some(
            (conversation) => conversation.id === newConversation.id,
          );

          if (exists) {
            return prev;
          }

          return [newConversation, ...prev];
        });
      });

      /*
       * Conversation read
       */

      channel.listen(".conversation.read", (event) => {
        const readConversation = event.conversation;

        if (!readConversation?.id) {
          return;
        }

        setConversations((prev) =>
          prev.map((conversation) =>
            conversation.id === readConversation.id
              ? {
                  ...conversation,
                  unread_count: readConversation.unread_count ?? 0,
                }
              : conversation,
          ),
        );

        setSelectedConversation((current) => {
          if (!current || current.id !== readConversation.id) {
            return current;
          }

          return {
            ...current,
            unread_count: readConversation.unread_count ?? 0,
          };
        });
      });
    });

    return () => {
      channelNames.forEach((channelName) => {
        echo.leave(channelName);
      });
    };
  }, [instagramAccountIds]);

  /*

* ---
* Selected conversation Reverb
* ---

*/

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

    /*
     * ========================================================
     * Message Status Updated
     * ========================================================
     *
     * Backend:
     *
     * queued
     *   ↓
     * sending
     *   ↓
     * sent
     *
     * This listener keeps the React message state synchronized
     * with the backend Job.
     */

    channel.listen(".message.status.updated", (event) => {
      const updatedMessage = event?.message;

      if (!updatedMessage?.id) {
        return;
      }

      if (
        updatedMessage.conversation_id &&
        String(updatedMessage.conversation_id) !== String(conversationId)
      ) {
        return;
      }

      /*
       * Backend may broadcast a partial message object.
       * Therefore we merge it into the existing message instead
       * of replacing the message state.
       */
      setMessages((currentMessages) => {
        let found = false;

        const updatedMessages = currentMessages.map((item) => {
          if (String(item.id) !== String(updatedMessage.id)) {
            return item;
          }

          found = true;

          return {
            ...item,
            ...updatedMessage,
            status: updatedMessage.status ?? item.status,
          };
        });

        /*
         * If the message was not found locally, add it.
         * This is useful when the status event arrives before
         * the HTTP response has updated the React state.
         */
        if (!found) {
          return [...currentMessages, updatedMessage];
        }

        return updatedMessages;
      });

      /*
       * Update conversation preview when message status changes.
       */
      const preview =
        updatedMessage.body ||
        {
          image: "[تصویر]",
          video: "[ویدئو]",
          audio: "[صوت]",
          attachment: "[فایل]",
        }[updatedMessage.type] ||
        "[پیام]";

      setConversations((prev) =>
        prev.map((conversation) =>
          conversation.id === conversationId
            ? {
                ...conversation,
                last_message_preview: preview,
                last_message_at:
                  updatedMessage.sent_at ?? conversation.last_message_at,
              }
            : conversation,
        ),
      );

      setSelectedConversation((current) =>
        current && current.id === conversationId
          ? {
              ...current,
              last_message_preview: preview,
              last_message_at:
                updatedMessage.sent_at ?? current.last_message_at,
            }
          : current,
      );
    });

    /*
     * ========================================================
     * New message
     * ========================================================
     */

    channel.listen(".message.received", (event) => {
      const incomingMessage = event.message;

      if (!incomingMessage?.id) {
        return;
      }

      if (String(incomingMessage.conversation_id) === String(conversationId)) {
        setMessages((prev) => {
          const exists = prev.some((item) => item.id === incomingMessage.id);

          if (exists) {
            return prev;
          }

          return [...prev, incomingMessage];
        });

        requestAnimationFrame(() => {
          const container = messagesScrollRef.current;

          if (container) {
            container.scrollTop = container.scrollHeight;
          }
        });
      }

      /*
       * Update conversation list
       */

      setConversations((prev) => {
        const conversationIndex = prev.findIndex(
          (conversation) => conversation.id === incomingMessage.conversation_id,
        );

        if (conversationIndex === -1) {
          return prev;
        }

        const conversation = prev[conversationIndex];

        const isCurrentConversation = conversation.id === conversationId;

        const preview =
          incomingMessage.body ||
          {
            image: "[تصویر]",
            video: "[ویدئو]",
            audio: "[صوت]",
            attachment: "[فایل]",
          }[incomingMessage.type] ||
          "[پیام]";

        const updatedConversation = {
          ...conversation,

          last_message_preview: preview,

          last_message_at: incomingMessage.sent_at,

          unread_count: isCurrentConversation
            ? 0
            : (conversation.unread_count ?? 0) + 1,
        };

        return [
          updatedConversation,
          ...prev.filter((_, index) => index !== conversationIndex),
        ];
      });

      /*
       * Current conversation remains read.
       */

      if (String(incomingMessage.conversation_id) === String(conversationId)) {
        setSelectedConversation((current) =>
          current
            ? {
                ...current,
                unread_count: 0,
                last_message_preview:
                  incomingMessage.body ||
                  {
                    image: "[تصویر]",
                    video: "[ویدئو]",
                    audio: "[صوت]",
                    attachment: "[فایل]",
                  }[incomingMessage.type] ||
                  "[پیام]",
                last_message_at: incomingMessage.sent_at,
              }
            : current,
        );
      }
    });

    return () => {
      echo.leave(channelName);
    };
  }, [selectedConversation?.id]);

  /*

* ---
* Mark conversation as read
* ---

*/

  const markConversationAsRead = async (conversation) => {
    if (!conversation?.id) {
      return;
    }

    if (!conversation.unread_count) {
      return;
    }

    try {
      await postMethod(`/instagram/conversations/${conversation.id}/read`);

      setConversations((prev) =>
        prev.map((item) =>
          item.id === conversation.id
            ? {
                ...item,
                unread_count: 0,
              }
            : item,
        ),
      );

      setSelectedConversation((current) => {
        if (!current || current.id !== conversation.id) {
          return current;
        }

        return {
          ...current,
          unread_count: 0,
        };
      });
    } catch (error) {
      console.error("Failed to mark conversation as read:", error);
    }
  };

  /*

* ---
* Select conversation
* ---

*/

  const handleSelectConversation = (conversation) => {
    setSelectedConversation(conversation);
    setMessage("");
    setSelectedFile(null);

    markConversationAsRead(conversation);
  };

  /*

* ---
* File selection
* ---

*/

  const handleFileSelect = (file) => {
    if (!file) {
      return;
    }

    setSelectedFile(file);

    requestAnimationFrame(() => {
      messageInputRef.current?.focus();
    });
  };

  /*

* ---
* Remove selected file
* ---

*/

  const handleRemoveFile = () => {
    setSelectedFile(null);

    requestAnimationFrame(() => {
      messageInputRef.current?.focus();
    });
  };

  /*

* ---
* Detect Media Type
* ---

*/

  const getMediaType = (file) => {
    if (!file?.type) {
      return "attachment";
    }

    if (file.type.startsWith("image/")) {
      return "image";
    }

    if (file.type.startsWith("video/")) {
      return "video";
    }

    if (file.type.startsWith("audio/")) {
      return "audio";
    }

    return "attachment";
  };

  /*

* ---
* Send message
* ---

*/

  const handleSendMessage = async () => {
    const value = message.trim();

    if ((!value && !selectedFile) || !selectedConversation?.id || sending) {
      requestAnimationFrame(() => {
        messageInputRef.current?.focus();
      });

      return;
    }

    try {
      setSending(true);

      let response;

      /*
       * --------------------------------------------------------
       * Media Message
       * --------------------------------------------------------
       */

      if (selectedFile) {
        const formData = new FormData();

        formData.append("type", getMediaType(selectedFile));

        formData.append("media", selectedFile);

        if (value) {
          formData.append("message", value);
        }

        response = await uploadPostMethod(
          `/instagram/conversations/${selectedConversation.id}/messages`,
          formData,
        );
      } else {
        /*
         * ------------------------------------------------------
         * Text Message
         * ------------------------------------------------------
         */

        response = await postMethod(
          `/instagram/conversations/${selectedConversation.id}/messages`,
          {
            message: value,
          },
        );
      }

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

        /*
         * Update conversation preview
         */

        const preview =
          createdMessage.body ||
          {
            image: "[تصویر]",
            video: "[ویدئو]",
            audio: "[صوت]",
            attachment: "[فایل]",
          }[createdMessage.type] ||
          "[پیام]";

        setConversations((prev) => {
          const conversationIndex = prev.findIndex(
            (item) => item.id === selectedConversation.id,
          );

          if (conversationIndex === -1) {
            return prev;
          }

          const current = prev[conversationIndex];

          const updated = {
            ...current,
            last_message_preview: preview,
            last_message_at: createdMessage.sent_at ?? current.last_message_at,
          };

          return [
            updated,
            ...prev.filter((_, index) => index !== conversationIndex),
          ];
        });

        setSelectedConversation((current) =>
          current
            ? {
                ...current,
                last_message_preview: preview,
                last_message_at:
                  createdMessage.sent_at ?? current.last_message_at,
              }
            : current,
        );

        requestAnimationFrame(() => {
          const container = messagesScrollRef.current;

          if (container) {
            container.scrollTop = container.scrollHeight;
          }
        });
      }

      setMessage("");
      setSelectedFile(null);

      requestAnimationFrame(() => {
        messageInputRef.current?.focus();
      });
    } catch (error) {
      console.error("Failed to send message:", error);

      requestAnimationFrame(() => {
        messageInputRef.current?.focus();
      });
    } finally {
      setSending(false);
    }
  };

  /*

* ---
* Emoji
* ---

*/

  const handleOpenEmoji = (event) => {
    setEmojiAnchor(event.currentTarget);
  };

  const handleCloseEmoji = () => {
    setEmojiAnchor(null);

    requestAnimationFrame(() => {
      messageInputRef.current?.focus();
    });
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

  /*

* ---
* Render
* ---

*/

  return (
    <Box>
      {" "}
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
            loadingMoreMessages={loadingMoreMessages}
            hasMoreMessages={messagesCurrentPage < messagesLastPage}
            onLoadMoreMessages={loadMoreMessages}
            messagesScrollRef={messagesScrollRef}
            previousScrollHeightRef={previousScrollHeightRef}
            shouldScrollToBottomRef={shouldScrollToBottomRef}
            message={message}
            sending={sending}
            selectedFile={selectedFile}
            messageInputRef={messageInputRef}
            emojiAnchor={emojiAnchor}
            onMessageChange={setMessage}
            onFileSelect={handleFileSelect}
            onRemoveFile={handleRemoveFile}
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
