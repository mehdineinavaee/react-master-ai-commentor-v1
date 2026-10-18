import { useState } from "react";
import {
  Box,
  Dialog,
  DialogContent,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import {
  ArchiveRounded,
  AudioFileRounded,
  CheckRounded,
  DescriptionRounded,
  DoneAllRounded,
  ErrorOutlineRounded,
  InsertDriveFileOutlined,
  PictureAsPdfRounded,
  ScheduleRounded,
  TableChartRounded,
  VideoFileRounded,
} from "@mui/icons-material";

const MessageBubble = ({ message }) => {
  const [imageOpen, setImageOpen] = useState(false);

  const isOutgoing = message.direction === "outgoing";
  const isAiGenerated = Boolean(message.ai_generated);

  const media = {
    ...(message.media || {}),
    url: message.media?.url || message.media_url || null,
  };

  const hasMedia = Boolean(media.url);

  const getStatusIcon = () => {
    if (!isOutgoing) {
      return null;
    }

    const status = String(message.status || "").toLowerCase();

    switch (status) {
      case "queued":
        return (
          <Tooltip title="در صف ارسال">
            <ScheduleRounded sx={{ fontSize: 14 }} />
          </Tooltip>
        );

      case "sending":
        return (
          <Tooltip title="در حال ارسال">
            <ScheduleRounded
              sx={{
                fontSize: 14,
                animation: "messagePulse 1.2s infinite",
                "@keyframes messagePulse": {
                  "0%": { opacity: 0.4 },
                  "50%": { opacity: 1 },
                  "100%": { opacity: 0.4 },
                },
              }}
            />
          </Tooltip>
        );

      case "sent":
        return (
          <Tooltip title="ارسال شد">
            <DoneAllRounded sx={{ fontSize: 15 }} />
          </Tooltip>
        );

      case "delivered":
        return (
          <Tooltip title="تحویل داده شد">
            <DoneAllRounded sx={{ fontSize: 15 }} />
          </Tooltip>
        );

      case "read":
        return (
          <Tooltip title="خوانده شد">
            <DoneAllRounded sx={{ fontSize: 15 }} />
          </Tooltip>
        );

      case "failed":
        return (
          <Tooltip title="ارسال ناموفق">
            <ErrorOutlineRounded sx={{ fontSize: 16 }} />
          </Tooltip>
        );

      default:
        return <CheckRounded sx={{ fontSize: 14 }} />;
    }
  };

  const formatFileSize = (size) => {
    if (size == null) {
      return null;
    }

    if (size < 1024) {
      return `${size} B`;
    }

    if (size < 1024 * 1024) {
      return `${(size / 1024).toFixed(1)} KB`;
    }

    if (size < 1024 * 1024 * 1024) {
      return `${(size / (1024 * 1024)).toFixed(1)} MB`;
    }

    return `${(size / (1024 * 1024 * 1024)).toFixed(1)} GB`;
  };

  const getExtension = () => {
    if (media.extension) {
      return media.extension.toLowerCase();
    }

    const filename = media.filename || "";

    if (filename.includes(".")) {
      return filename.split(".").pop().toLowerCase();
    }

    if (media.url) {
      try {
        const pathname = new URL(media.url, window.location.origin).pathname;

        const lastPart = pathname.split("/").pop() || "";

        if (lastPart.includes(".")) {
          return lastPart.split(".").pop().toLowerCase();
        }
      } catch {
        // Ignore invalid URL and continue with empty extension.
      }
    }

    return "";
  };

  const extension = getExtension();

  const isPdf = message.type === "attachment" && extension === "pdf";

  const getFileIcon = () => {
    if (extension === "pdf") {
      return (
        <PictureAsPdfRounded
          sx={{
            fontSize: 42,
            opacity: 0.8,
          }}
        />
      );
    }

    if (["doc", "docx", "txt", "rtf", "odt"].includes(extension)) {
      return (
        <DescriptionRounded
          sx={{
            fontSize: 42,
            opacity: 0.8,
          }}
        />
      );
    }

    if (["xls", "xlsx", "csv", "ods"].includes(extension)) {
      return (
        <TableChartRounded
          sx={{
            fontSize: 42,
            opacity: 0.8,
          }}
        />
      );
    }

    if (["zip", "rar", "7z", "tar", "gz"].includes(extension)) {
      return (
        <ArchiveRounded
          sx={{
            fontSize: 42,
            opacity: 0.8,
          }}
        />
      );
    }

    if (["mp3", "wav", "m4a", "aac", "ogg", "flac"].includes(extension)) {
      return (
        <AudioFileRounded
          sx={{
            fontSize: 42,
            opacity: 0.8,
          }}
        />
      );
    }

    if (["mp4", "mov", "webm", "avi", "mkv"].includes(extension)) {
      return (
        <VideoFileRounded
          sx={{
            fontSize: 42,
            opacity: 0.8,
          }}
        />
      );
    }

    return (
      <InsertDriveFileOutlined
        sx={{
          fontSize: 42,
          opacity: 0.75,
        }}
      />
    );
  };

  const renderImage = () => {
    if (!hasMedia) {
      return null;
    }

    return (
      <>
        <Box
          component="button"
          type="button"
          onClick={() => setImageOpen(true)}
          sx={{
            display: "block",
            width: "100%",
            p: 0,
            m: 0,
            border: 0,
            background: "transparent",
            cursor: "pointer",
            overflow: "hidden",
            borderRadius: 2,
          }}
        >
          <Box
            component="img"
            src={media.url}
            alt={media.filename || "تصویر"}
            sx={{
              display: "block",
              maxWidth: "100%",
              maxHeight: 360,
              width: "auto",
              height: "auto",
              objectFit: "contain",
              mx: "auto",
              transition: "transform 0.2s ease",
              "&:hover": {
                transform: "scale(1.02)",
              },
            }}
          />
        </Box>

        <Dialog
          open={imageOpen}
          onClose={() => setImageOpen(false)}
          maxWidth="lg"
          fullWidth
        >
          <DialogContent
            sx={{
              p: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "black",
              position: "relative",
            }}
          >
            <IconButton
              onClick={() => setImageOpen(false)}
              sx={{
                position: "absolute",
                top: 8,
                right: 8,
                color: "white",
                zIndex: 1,
              }}
            >
              ×
            </IconButton>

            <Box
              component="img"
              src={media.url}
              alt={media.filename || "تصویر"}
              sx={{
                display: "block",
                maxWidth: "100%",
                maxHeight: "85vh",
                objectFit: "contain",
              }}
            />
          </DialogContent>
        </Dialog>
      </>
    );
  };

  const renderVideo = () => {
    if (!hasMedia) {
      return null;
    }

    return (
      <Box
        sx={{
          width: "100%",
          maxWidth: 420,
          borderRadius: 2,
          overflow: "hidden",
          bgcolor: "black",
        }}
      >
        <Box
          component="video"
          src={media.url}
          controls
          preload="metadata"
          sx={{
            display: "block",
            width: "100%",
            maxHeight: 360,
          }}
        />
      </Box>
    );
  };

  const renderAudio = () => {
    if (!hasMedia) {
      return null;
    }

    return (
      <Stack
        direction="row"
        spacing={1}
        sx={{
          alignItems: "center",
          minWidth: { xs: 220, sm: 280 },
          maxWidth: 360,
        }}
      >
        <AudioFileRounded
          sx={{
            opacity: 0.7,
            flexShrink: 0,
          }}
        />

        <Box
          component="audio"
          src={media.url}
          controls
          preload="metadata"
          sx={{
            width: "100%",
            height: 40,
          }}
        />
      </Stack>
    );
  };

  const renderPdf = () => {
    if (!hasMedia) {
      return null;
    }

    return (
      <Box
        component="a"
        href={media.url}
        target="_blank"
        rel="noopener noreferrer"
        sx={{
          display: "block",
          width: "100%",
          maxWidth: 420,
          textDecoration: "none",
          color: "inherit",
        }}
      >
        <Box
          sx={{
            width: "100%",
            height: 300,
            borderRadius: 2,
            overflow: "hidden",
            bgcolor: "white",
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          <Box
            component="iframe"
            src={`${media.url}#toolbar=0&navpanes=0&scrollbar=0`}
            title={media.filename || "PDF"}
            sx={{
              display: "block",
              width: "100%",
              height: "100%",
              border: 0,
              pointerEvents: "none",
            }}
          />
        </Box>

        <Stack
          direction="row"
          spacing={1}
          sx={{
            alignItems: "center",
            mt: 1,
          }}
        >
          <PictureAsPdfRounded
            sx={{
              fontSize: 28,
              opacity: 0.8,
            }}
          />

          <Box sx={{ minWidth: 0 }}>
            <Typography
              variant="body2"
              sx={{
                fontWeight: 600,
                wordBreak: "break-word",
              }}
            >
              {media.filename || "فایل PDF"}
            </Typography>

            {(media.size != null || media.mime_type) && (
              <Typography
                variant="caption"
                sx={{
                  display: "block",
                  opacity: 0.65,
                  mt: 0.25,
                }}
              >
                {[media.mime_type, formatFileSize(media.size)]
                  .filter(Boolean)
                  .join(" • ")}
              </Typography>
            )}
          </Box>
        </Stack>
      </Box>
    );
  };

  const renderAttachment = () => {
    if (!hasMedia) {
      return null;
    }

    return (
      <Box
        component="a"
        href={media.url}
        target="_blank"
        rel="noopener noreferrer"
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.25,
          minWidth: 220,
          maxWidth: 360,
          color: "inherit",
          textDecoration: "none",
          p: 1.25,
          borderRadius: 2,
          bgcolor: "rgba(0,0,0,0.08)",
          transition: "background-color 0.2s ease",
          "&:hover": {
            bgcolor: "rgba(0,0,0,0.14)",
          },
        }}
      >
        {getFileIcon()}

        <Box
          sx={{
            minWidth: 0,
            flex: 1,
          }}
        >
          <Typography
            variant="body2"
            sx={{
              fontWeight: 600,
              wordBreak: "break-word",
            }}
          >
            {media.filename || "فایل پیوست"}
          </Typography>

          {(media.size != null || media.mime_type) && (
            <Typography
              variant="caption"
              sx={{
                display: "block",
                opacity: 0.65,
                mt: 0.25,
              }}
            >
              {[media.mime_type, formatFileSize(media.size)]
                .filter(Boolean)
                .join(" • ")}
            </Typography>
          )}
        </Box>
      </Box>
    );
  };

  const renderMedia = () => {
    if (!hasMedia) {
      return null;
    }

    switch (message.type) {
      case "image":
        return renderImage();

      case "video":
        return renderVideo();

      case "audio":
        return renderAudio();

      case "attachment":
        return isPdf ? renderPdf() : renderAttachment();

      default:
        return null;
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: isOutgoing ? "flex-end" : "flex-start",
      }}
    >
      <Box
        sx={{
          maxWidth: {
            xs: "88%",
            sm: "75%",
          },

          minWidth: message.type === "audio" ? 260 : undefined,

          px: message.type === "image" ? 0.75 : 2,

          py: message.type === "image" ? 0.75 : 1.25,

          borderRadius: 2.5,

          bgcolor: isOutgoing ? "grey" : "background.paper",

          color: isOutgoing ? "primary.contrastText" : "text.primary",

          border: isOutgoing ? "none" : "1px solid",

          borderColor: "divider",
          overflow: "hidden",
        }}
      >
        {renderMedia()}

        {message.body && (
          <Typography
            variant="body2"
            sx={{
              lineHeight: 1.8,
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
              mt: hasMedia ? 1 : 0,
              px: message.type === "image" ? 0.75 : 0,
              pb: message.type === "image" ? 0.25 : 0,
            }}
          >
            {message.body}
          </Typography>
        )}

        <Stack
          direction="row"
          spacing={0.5}
          sx={{
            alignItems: "center",
            justifyContent: "flex-end",
            mt: 0.5,
            px: message.type === "image" ? 0.75 : 0,
            opacity: 0.75,
          }}
        >
          {isAiGenerated && (
            <Tooltip title="پاسخ تولیدشده توسط هوش مصنوعی">
              <Typography
                component="span"
                variant="caption"
                sx={{
                  fontSize: "0.62rem",
                  fontWeight: 700,
                  lineHeight: 1,
                  px: 0.5,
                  py: 0.2,
                  border: "1px solid",
                  borderColor: "currentColor",
                  borderRadius: 0.75,
                  opacity: 0.9,
                }}
              >
                AI
              </Typography>
            </Tooltip>
          )}

          {message.sent_at && (
            <Typography
              variant="caption"
              sx={{
                fontSize: "0.68rem",
              }}
            >
              {new Date(message.sent_at).toLocaleTimeString("fa-IR", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </Typography>
          )}

          {getStatusIcon()}
        </Stack>
      </Box>
    </Box>
  );
};

export default MessageBubble;
