import { useState } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { PlayArrowRounded, SmartToyRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const AITest = () => {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");

  const handleTest = () => {
    if (!message.trim()) return;

    setResponse(
      "این یک پاسخ آزمایشی از هوش مصنوعی است. در این قسمت می‌توانید رفتار مدل و Promptهای خود را آزمایش کنید.",
    );
  };

  return (
    <Box>
      <PageHeader
        title="تست هوش مصنوعی"
        description="محیط آزمایشی برای بررسی پاسخ‌های AI"
        icon={SmartToyRounded}
      />

      <Card
        sx={{
          maxWidth: 1000,
          borderRadius: 4,
          border: 1,
          borderColor: "divider",
        }}
      >
        <CardContent sx={{ p: { xs: 2, md: 4 } }}>
          <Stack spacing={3}>
            <TextField
              multiline
              minRows={5}
              fullWidth
              label="پیام ورودی"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="پیام خود را برای تست وارد کنید..."
            />

            <Button
              variant="contained"
              startIcon={<PlayArrowRounded />}
              onClick={handleTest}
              sx={{ alignSelf: "flex-start" }}
            >
              اجرای تست
            </Button>

            {response && (
              <Box
                sx={{
                  p: 2.5,
                  borderRadius: 3,
                  bgcolor: "background.default",
                  border: 1,
                  borderColor: "divider",
                }}
              >
                <Typography variant="caption" color="text.secondary">
                  پاسخ AI
                </Typography>

                <Typography sx={{ mt: 1 }}>{response}</Typography>
              </Box>
            )}
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AITest;
