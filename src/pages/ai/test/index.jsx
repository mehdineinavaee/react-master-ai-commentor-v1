import { useState } from "react";
import { Box } from "@mui/material";
import { SmartToyRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import AITestForm from "./components/AITestForm";
import AITestPreview from "./components/AITestPreview";

const AITest = () => {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");
  const [testing, setTesting] = useState(false);

  const handleTest = () => {
    const value = message.trim();

    if (!value || testing) return;

    setTesting(true);
    setResponse("");

    setTimeout(() => {
      setResponse(
        "این یک پاسخ آزمایشی از هوش مصنوعی است. در این قسمت می‌توانید رفتار مدل و Promptهای خود را آزمایش کنید.",
      );

      setTesting(false);
    }, 600);
  };

  const handleMessageChange = (event) => {
    setMessage(event.target.value);
    setResponse("");
  };

  return (
    <Box>
      <PageHeader
        title="تست هوش مصنوعی"
        description="محیط آزمایشی برای بررسی پاسخ‌های AI"
        icon={SmartToyRounded}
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
        <AITestForm
          message={message}
          response={response}
          testing={testing}
          onMessageChange={handleMessageChange}
          onTest={handleTest}
        />

        <AITestPreview
          message={message}
          response={response}
          testing={testing}
        />
      </Box>
    </Box>
  );
};

export default AITest;
