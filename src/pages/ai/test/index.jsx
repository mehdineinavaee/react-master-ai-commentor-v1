import { useState } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { PlayArrowRounded, SmartToyRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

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
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          boxShadow: "none",
          overflow: "hidden",
        }}
      >
        <CardContent sx={{ p: { xs: 2.5, sm: 3, md: 4 } }}>
          <Stack spacing={3}>
            <Box>
              <Typography variant="h6" fontWeight={700}>
                پیام آزمایشی
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.5 }}
              >
                یک پیام وارد کنید تا نحوه پاسخ‌گویی هوش مصنوعی را بررسی کنید.
              </Typography>
            </Box>

            <Divider />

            <TextField
              multiline
              minRows={5}
              fullWidth
              label="پیام ورودی"
              value={message}
              onChange={(event) => {
                setMessage(event.target.value);
                setResponse("");
              }}
              placeholder="پیام خود را برای تست وارد کنید..."
            />

            <Button
              variant="contained"
              size="large"
              startIcon={<PlayArrowRounded />}
              onClick={handleTest}
              disabled={!message.trim() || testing}
              sx={{
                alignSelf: "flex-start",
                borderRadius: 2.5,
                px: 2.5,
                fontWeight: 600,
                boxShadow: "none",
                "&:hover": {
                  boxShadow: "none",
                },
              }}
            >
              {testing ? "در حال پردازش..." : "اجرای تست"}
            </Button>

            {response && (
              <>
                <Divider />

                <Box
                  sx={{
                    p: 2.5,
                    borderRadius: 2.5,
                    bgcolor: "action.hover",
                    border: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  <Typography variant="subtitle2" fontWeight={700}>
                    پاسخ AI
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      mt: 1,
                      lineHeight: 1.9,
                    }}
                  >
                    {response}
                  </Typography>
                </Box>
              </>
            )}
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AITest;
