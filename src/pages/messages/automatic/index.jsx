import { useState } from "react";
import { Box, Button } from "@mui/material";
import { AddRounded, MessageRounded } from "@mui/icons-material";
import PageHeader from "../../../components/PageHeader";
import AutomaticMessageList from "./components/AutomaticMessageList";
import AutomaticMessagePreview from "./components/AutomaticMessagePreview";
import { initialMessages } from "./data/automaticMessagesData";
const AutomaticMessages = () => {
  const [messages, setMessages] = useState(initialMessages);
  const [selectedId, setSelectedId] = useState(initialMessages[0].id);
  const selectedMessage =
    messages.find((message) => message.id === selectedId) || messages[0];
  const handleToggle = (id, checked) => {
    setMessages((current) =>
      current.map((message) =>
        message.id === id ? { ...message, active: checked } : message,
      ),
    );
  };
  const handleSelect = (id) => {
    setSelectedId(id);
  };
  return (
    <Box>
      <PageHeader
        title="پیام‌های خودکار"
        description="مدیریت پیام‌های خودکار"
        icon={MessageRounded}
        action={
          <Button
            variant="contained"
            startIcon={<AddRounded />}
            sx={{
              borderRadius: 2.5,
              px: 2,
              py: 1,
              fontWeight: 600,
              boxShadow: "none",
              "&:hover": { boxShadow: "none" },
            }}
          >
            پیام جدید
          </Button>
        }
      />
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "minmax(0, 1fr) 340px" },
          gap: { xs: 3, lg: 5 },
          alignItems: "start",
        }}
      >
        <AutomaticMessageList
          messages={messages}
          selectedId={selectedId}
          onSelect={handleSelect}
          onToggle={handleToggle}
        />
        <AutomaticMessagePreview selectedMessage={selectedMessage} />
      </Box>
    </Box>
  );
};
export default AutomaticMessages;
