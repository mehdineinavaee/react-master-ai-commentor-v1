import { useRef, useState } from "react";
import { Box } from "@mui/material";
import { AlternateEmailRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import MentionAutomationForm from "./components/MentionAutomationForm";
import MentionAutomationPreview from "./components/MentionAutomationPreview";

const AutomationMentions = () => {
  const [active, setActive] = useState(true);

  const [response, setResponse] = useState(
    "سلام 👋\nممنون که ما رو در استوری خودتون منشن کردید.\nخوشحالیم که همراه ما هستید ❤️",
  );

  const [emojiAnchor, setEmojiAnchor] = useState(null);

  const responseInputRef = useRef(null);

  const handleOpenEmoji = (event) => {
    setEmojiAnchor(event.currentTarget);
  };

  const handleCloseEmoji = () => {
    setEmojiAnchor(null);
  };

  const handleEmojiSelect = (emojiData) => {
    const emoji = emojiData.emoji;
    const input = responseInputRef.current;

    if (!input) {
      setResponse((current) => current + emoji);
      return;
    }

    const start = input.selectionStart ?? response.length;
    const end = input.selectionEnd ?? response.length;

    const newValue = response.slice(0, start) + emoji + response.slice(end);

    setResponse(newValue);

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
        title="مدیریت منشن‌ها"
        description="پاسخ خودکار به منشن‌های کاربران"
        icon={AlternateEmailRounded}
      />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(0, 850px) 340px",
          },
          gap: {
            xs: 3,
            lg: 5,
          },
          alignItems: "start",
        }}
      >
        <MentionAutomationForm
          active={active}
          response={response}
          responseInputRef={responseInputRef}
          emojiAnchor={emojiAnchor}
          onActiveChange={setActive}
          onResponseChange={setResponse}
          onOpenEmoji={handleOpenEmoji}
          onCloseEmoji={handleCloseEmoji}
          onEmojiSelect={handleEmojiSelect}
        />

        <Box
          sx={{
            position: {
              xs: "relative",
              lg: "sticky",
            },
            top: {
              lg: 24,
            },
            display: "flex",
            justifyContent: "center",
            order: {
              xs: -1,
              lg: 0,
            },
          }}
        >
          <MentionAutomationPreview active={active} response={response} />
        </Box>
      </Box>
    </Box>
  );
};

export default AutomationMentions;
