import { useCallback, useState } from "react";
import { Alert, Box, Snackbar } from "@mui/material";
import { SmartToyRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import useServices from "../../../utils/useServices";
import AITestForm from "./components/AITestForm";
import AITestPreview from "./components/AITestPreview";

const AITest = () => {
  const { postMethod } = useServices();

  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");
  const [testing, setTesting] = useState(false);
  const [error, setError] = useState("");
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const handleTest = useCallback(async () => {
    const value = message.trim();

    if (!value || testing) return;

    try {
      setTesting(true);
      setError("");
      setResponse("");

      const result = await postMethod("/ai/test", {
        message: value,
      });

      const data = result?.data;

      if (result?.status >= 200 && result?.status <= 206) {
        const generatedResponse = data?.data?.response ?? "";

        setResponse(generatedResponse);

        setSnackbar({
          open: true,
          message: "پاسخ AI با موفقیت دریافت شد.",
          severity: "success",
        });

        return;
      }

      setError("دریافت پاسخ AI انجام نشد.");
    } catch (err) {
      console.error("Error testing AI:", err);

      const errorMessage =
        err?.response?.data?.message || "تست هوش مصنوعی با خطا مواجه شد.";

      setError(errorMessage);

      setSnackbar({
        open: true,
        message: errorMessage,
        severity: "error",
      });
    } finally {
      setTesting(false);
    }
  }, [message, postMethod, testing]);

  const handleMessageChange = useCallback((event) => {
    setMessage(event.target.value);
    setResponse("");
    setError("");
  }, []);

  const handleCloseSnackbar = useCallback(() => {
    setSnackbar((prev) => ({
      ...prev,
      open: false,
    }));
  }, []);

  return (
    <Box>
      <PageHeader
        title="تست هوش مصنوعی"
        description="محیط آزمایشی برای بررسی پاسخ‌های AI"
        icon={SmartToyRounded}
      />

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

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

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        message={snackbar.message}
      />
    </Box>
  );
};

export default AITest;
