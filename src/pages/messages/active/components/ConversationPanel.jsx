import { useEffect, useRef, useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  Divider,
  Typography,
} from "@mui/material";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import VideoFileOutlinedIcon from "@mui/icons-material/VideoFileOutlined";
import AudiotrackOutlinedIcon from "@mui/icons-material/AudiotrackOutlined";
import PictureAsPdfOutlinedIcon from "@mui/icons-material/PictureAsPdfOutlined";

import MessageComposer from "./MessageComposer";
import MessageBubble from "./MessageBubble";
import useServices from "../../../../utils/useServices";

const ConversationPanel = ({
  conversation,
  messages,
  loading,
  loadingMoreMessages,
  hasMoreMessages,
  onLoadMoreMessages,

  messagesScrollRef,
  previousScrollHeightRef,
  shouldScrollToBottomRef,

  message,
  sending,
  selectedFile,
  messageInputRef,
  emojiAnchor,
  onMessageChange,
  onFileSelect,
  onRemoveFile,
  onSendMessage,
  onOpenEmoji,
  onCloseEmoji,
  onEmojiSelect,
}) => {
  const username =
    conversation?.participant_username ||
    conversation?.participant_name ||
    "کاربر";

  const loadMoreTriggerRef = useRef(null);

  const { postMethod } = useServices();

  const [testingWebhook, setTestingWebhook] = useState(false);

  /*
   * ---
   * Intersection Observer
   * ---
   */

  useEffect(() => {
    const trigger = loadMoreTriggerRef.current;
    const container = messagesScrollRef.current;

    if (
      !trigger ||
      !container ||
      !hasMoreMessages ||
      loading ||
      loadingMoreMessages
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (
          entry.isIntersecting &&
          hasMoreMessages &&
          !loadingMoreMessages &&
          !loading
        ) {
          onLoadMoreMessages();
        }
      },
      {
        root: container,
        rootMargin: "100px 0px 0px 0px",
        threshold: 0,
      },
    );

    observer.observe(trigger);

    return () => {
      observer.disconnect();
    };
  }, [
    hasMoreMessages,
    loading,
    loadingMoreMessages,
    onLoadMoreMessages,
    messagesScrollRef,
  ]);

  /*
   * ---
   * Initial scroll to bottom
   * ---
   */

  useEffect(() => {
    if (loading || !messages.length || !shouldScrollToBottomRef.current) {
      return;
    }

    const container = messagesScrollRef.current;

    if (!container) {
      return;
    }

    requestAnimationFrame(() => {
      container.scrollTop = container.scrollHeight;
      shouldScrollToBottomRef.current = false;
    });
  }, [messages, loading, messagesScrollRef, shouldScrollToBottomRef]);

  /*
   * ---
   * Preserve scroll after loading older messages
   * ---
   */

  useEffect(() => {
    if (loadingMoreMessages || previousScrollHeightRef.current === null) {
      return;
    }

    const container = messagesScrollRef.current;

    if (!container) {
      previousScrollHeightRef.current = null;
      return;
    }

    const previousScrollHeight = previousScrollHeightRef.current;

    requestAnimationFrame(() => {
      const newScrollHeight = container.scrollHeight;

      const heightDifference = newScrollHeight - previousScrollHeight;

      container.scrollTop += heightDifference;

      previousScrollHeightRef.current = null;
    });
  }, [
    messages,
    loadingMoreMessages,
    messagesScrollRef,
    previousScrollHeightRef,
  ]);

  /*
   * ---
   * Fake Webhook Test
   * ---
   */

  const webhookMedia = {
    text: {
      type: "text",
      body: "سلام، این یک پیام تستی از Webhook است.",
      icon: <ScienceOutlinedIcon />,
      label: "متن",
    },

    image: {
      type: "image",
      body: null,
      media_url: "https://www.w3schools.com/w3images/lights.jpg",
      metadata: {
        filename: "incoming-test-image.jpg",
        mime_type: "image/jpeg",
        size: 24576,
        extension: "jpg",
        width: 1024,
        height: 683,
        source: "react_test",
      },
      icon: <ImageOutlinedIcon />,
      label: "تصویر",
    },

    video: {
      type: "video",
      body: null,
      media_url: "https://www.w3schools.com/html/mov_bbb.mp4",
      metadata: {
        filename: "incoming-test-video.mp4",
        mime_type: "video/mp4",
        size: 5242880,
        extension: "mp4",
        duration: 10,
        source: "react_test",
      },
      icon: <VideoFileOutlinedIcon />,
      label: "ویدئو",
    },

    audio: {
      type: "audio",
      body: null,
      media_url:
        "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
      metadata: {
        filename: "incoming-test-audio.mp3",
        mime_type: "audio/mpeg",
        size: 7340032,
        extension: "mp3",
        duration: 30,
        source: "react_test",
      },
      icon: <AudiotrackOutlinedIcon />,
      label: "صوت",
    },

    attachment: {
      type: "attachment",
      body: null,
      media_url:
        "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      metadata: {
        filename: "incoming-test-document.pdf",
        mime_type: "application/pdf",
        size: 13264,
        extension: "pdf",
        source: "react_test",
      },
      icon: <PictureAsPdfOutlinedIcon />,
      label: "PDF",
    },
  };

  const handleTestWebhook = async (mediaType = "text") => {
    if (
      testingWebhook ||
      !conversation?.external_id ||
      !conversation?.instagram_account?.external_id
    ) {
      return;
    }

    const media = webhookMedia[mediaType];

    setTestingWebhook(true);

    try {
      await postMethod("/webhooks/instagram", {
        account_external_id: conversation.instagram_account.external_id,

        conversation_external_id: conversation.external_id,

        message_external_id: `fake-test-${mediaType}-${Date.now()}`,

        sender_external_id:
          conversation.participant_external_id || "fake-user-001",

        recipient_external_id: conversation.instagram_account.external_id,

        type: media.type,

        body: media.body || null,

        media_url: media.media_url || null,

        sent_at: new Date().toISOString(),

        metadata: {
          source: "react_test",
          ...(media.metadata || {}),
        },
      });
    } catch (error) {
      console.error("Error testing Instagram webhook:", error);
    } finally {
      setTestingWebhook(false);
    }
  };

  /*
   * ---
   * Render
   * ---
   */

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        height: {
          xs: 600,
          md: 520,
        },
        minHeight: 0,
      }}
    >
      {/* Conversation Header */}
      <Box
        sx={{
          px: { xs: 2, sm: 2.5 },
          py: 2,
          flexShrink: 0,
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
          @{username.replace(/^@/, "")}{" "}
        </Typography>

        <Typography variant="caption" color="text.secondary">
          گفتگو
        </Typography>
      </Box>

      <Divider />

      {/* Messages */}
      <Box
        ref={messagesScrollRef}
        sx={{
          flex: 1,
          minHeight: 0,
          px: { xs: 2, sm: 3 },
          bgcolor: "action.hover",
          overflowY: "auto",
          scrollBehavior: "auto",
        }}
      >
        {loading ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              py: 4,
            }}
          >
            <Typography variant="body2" color="text.secondary">
              در حال دریافت پیام‌ها...
            </Typography>
          </Box>
        ) : (
          <Box
            sx={{
              minHeight: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-start",
            }}
          >
            {/* Sentinel */}
            <Box
              ref={loadMoreTriggerRef}
              sx={{
                height: 1,
                width: "100%",
                flexShrink: 0,
              }}
            />

            {loadingMoreMessages && (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 1,
                  py: 1.5,
                }}
              >
                <CircularProgress size={18} />

                <Typography variant="caption" color="text.secondary">
                  در حال دریافت پیام‌های قبلی...
                </Typography>
              </Box>
            )}

            {messages.length === 0 ? (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  textAlign: "center",
                  py: 3,
                }}
              >
                هنوز پیامی وجود ندارد.
              </Typography>
            ) : (
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 1.5,
                  py: { xs: 2, sm: 3 },
                }}
              >
                {messages.map((item) => (
                  <MessageBubble key={item.id} message={item} />
                ))}
              </Box>
            )}

            {!hasMoreMessages && messages.length > 0 && (
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                  display: "block",
                  textAlign: "center",
                  py: 1.5,
                  opacity: 0.6,
                }}
              >
                ابتدای گفتگو
              </Typography>
            )}
          </Box>
        )}
      </Box>

      <Divider />

      {/* Fake Webhook Test */}
      <Box
        sx={{
          px: { xs: 2, sm: 3 },
          py: 1,
          display: "flex",
          flexWrap: "wrap",
          gap: 1,
          justifyContent: "flex-start",
          flexShrink: 0,
        }}
      >
        {Object.entries(webhookMedia).map(([key, media]) => (
          <Button
            key={key}
            size="small"
            variant="outlined"
            startIcon={
              testingWebhook ? <CircularProgress size={16} /> : media.icon
            }
            onClick={() => handleTestWebhook(key)}
            disabled={testingWebhook || !conversation?.external_id}
          >
            تست {media.label}
          </Button>
        ))}
      </Box>

      <Divider />

      {/* Composer */}
      <Box sx={{ flexShrink: 0 }}>
        <MessageComposer
          message={message}
          sending={sending}
          selectedFile={selectedFile}
          messageInputRef={messageInputRef}
          emojiAnchor={emojiAnchor}
          onMessageChange={onMessageChange}
          onFileSelect={onFileSelect}
          onRemoveFile={onRemoveFile}
          onSendMessage={onSendMessage}
          onOpenEmoji={onOpenEmoji}
          onCloseEmoji={onCloseEmoji}
          onEmojiSelect={onEmojiSelect}
        />
      </Box>
    </Box>
  );
};

export default ConversationPanel;
