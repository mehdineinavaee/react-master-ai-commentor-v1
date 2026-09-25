import { useRef, useState } from "react";

import { Box } from "@mui/material";
import { MessageRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

import DirectAutomationForm from "./components/DirectAutomationForm";
import DirectAutomationPreview from "./components/DirectAutomationPreview";

const AutomationDirect = () => {
  const [active, setActive] = useState(true);
  const [triggerWords, setTriggerWords] = useState("سلام، قیمت، خرید");
  const [response, setResponse] = useState(
    "سلام 👋\nخیلی خوشحالیم که پیام دادید.\nچطور می‌توانیم کمکتان کنیم؟",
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
        title="اتوماسیون دایرکت"
        description="مدیریت پاسخ خودکار به پیام‌های دایرکت"
        icon={MessageRounded}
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
        <DirectAutomationForm
          active={active}
          triggerWords={triggerWords}
          response={response}
          responseInputRef={responseInputRef}
          emojiAnchor={emojiAnchor}
          onActiveChange={setActive}
          onTriggerWordsChange={setTriggerWords}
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
          <DirectAutomationPreview
            active={active}
            triggerWords={triggerWords}
            response={response}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default AutomationDirect;
