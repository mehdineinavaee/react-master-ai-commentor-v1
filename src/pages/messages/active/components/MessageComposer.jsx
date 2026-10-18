import { useContext, useEffect, useRef, useState } from "react";
import {
  ArchiveRounded,
  AttachFileRounded,
  AudioFileRounded,
  CloseRounded,
  DescriptionRounded,
  EmojiEmotionsRounded,
  InsertDriveFileOutlined,
  PictureAsPdfRounded,
  TableChartRounded,
  VideoFileRounded,
} from "@mui/icons-material";
import {
  Box,
  IconButton,
  Popover,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import EmojiPickerButton from "../../../../components/EmojiPicker";
import ProgressBarContext from "../../../../context/ProgressBarContext";

const MessageComposer = ({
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
  const fileInputRef = useRef(null);

  const [previewUrl, setPreviewUrl] = useState(null);

  const { progress } = useContext(ProgressBarContext);

  useEffect(() => {
    if (!selectedFile) {
      setPreviewUrl(null);
      return undefined;
    }

    const url = URL.createObjectURL(selectedFile);

    setPreviewUrl(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [selectedFile]);

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      onSendMessage();
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    if (file) {
      onFileSelect(file);
    }

    event.target.value = "";
  };

  const formatFileSize = (size) => {
    if (size == null) {
      return "";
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
    if (!selectedFile) {
      return "";
    }

    const filename = selectedFile.name || "";

    if (!filename.includes(".")) {
      return "";
    }

    return filename.split(".").pop().toLowerCase();
  };

  const getFileIcon = () => {
    const extension = getExtension();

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

  const renderPreviewContent = () => {
    if (!selectedFile || !previewUrl) {
      return null;
    }

    if (selectedFile.type.startsWith("image/")) {
      return (
        <Box
          component="img"
          src={previewUrl}
          alt={selectedFile.name}
          sx={{
            display: "block",
            maxWidth: "100%",
            maxHeight: 220,
            width: "auto",
            height: "auto",
            objectFit: "contain",
            borderRadius: 1.5,
            mx: "auto",
          }}
        />
      );
    }

    if (selectedFile.type.startsWith("video/")) {
      return (
        <Box
          component="video"
          src={previewUrl}
          controls
          preload="metadata"
          sx={{
            display: "block",
            width: "100%",
            maxWidth: 360,
            maxHeight: 220,
            borderRadius: 1.5,
            bgcolor: "black",
            mx: "auto",
          }}
        />
      );
    }

    if (selectedFile.type.startsWith("audio/")) {
      return (
        <Box
          component="audio"
          src={previewUrl}
          controls
          preload="metadata"
          sx={{
            display: "block",
            width: "100%",
            maxWidth: 360,
            height: 42,
          }}
        />
      );
    }

    return (
      <Stack
        direction="row"
        spacing={1.5}
        sx={{
          alignItems: "center",
          minWidth: 0,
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
            {selectedFile.name}
          </Typography>

          <Typography
            variant="caption"
            sx={{
              display: "block",
              mt: 0.25,
              opacity: 0.65,
            }}
          >
            {formatFileSize(selectedFile.size)}
          </Typography>
        </Box>
      </Stack>
    );
  };

  return (
    <Box sx={{ p: { xs: 1.5, sm: 2 } }}>
      {selectedFile && (
        <Box
          sx={{
            mb: 1.5,
            position: "relative",
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 2,
            bgcolor: "background.paper",
            overflow: "hidden",
          }}
        >
          <IconButton
            size="small"
            onClick={onRemoveFile}
            disabled={sending}
            sx={{
              position: "absolute",
              top: 8,
              right: 8,
              zIndex: 2,
              bgcolor: "background.paper",
              border: "1px solid",
              borderColor: "divider",
              boxShadow: 1,
              "&:hover": {
                bgcolor: "action.hover",
              },
            }}
          >
            <CloseRounded fontSize="small" />
          </IconButton>

          <Box
            sx={{
              p: 1.5,
              pt: 2,
              minHeight: 80,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "background.paper",
            }}
          >
            {renderPreviewContent()}
          </Box>

          <Box
            sx={{
              px: 1.5,
              py: 1,
              borderTop: "1px solid",
              borderColor: "divider",
              bgcolor: "background.paper",
            }}
          >
            <Typography
              variant="caption"
              sx={{
                display: "block",
                fontWeight: 600,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                pr: 4,
              }}
            >
              {selectedFile.name}
            </Typography>

            <Typography
              variant="caption"
              sx={{
                display: "block",
                mt: 0.25,
                opacity: 0.65,
              }}
            >
              {formatFileSize(selectedFile.size)}
            </Typography>
          </Box>
        </Box>
      )}

      <Stack
        direction="row"
        spacing={1}
        sx={{
          alignItems: "center",
        }}
      >
        <Tooltip title="افزودن فایل">
          <IconButton
            size="small"
            onClick={() => fileInputRef.current?.click()}
            disabled={sending}
          >
            <AttachFileRounded fontSize="small" />
          </IconButton>
        </Tooltip>

        <input
          ref={fileInputRef}
          type="file"
          hidden
          onChange={handleFileChange}
          accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.xls,.xlsx,.csv,.txt,.zip,.rar,.7z"
        />

        <Box
          sx={{
            position: "relative",
            flex: 1,
          }}
        >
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
          disabled={sending || (!message.trim() && !selectedFile)}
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
          {/* Send icon */}
          <span style={{ fontSize: 18 }}>➤</span>
        </IconButton>
      </Stack>
    </Box>
  );
};

export default MessageComposer;
