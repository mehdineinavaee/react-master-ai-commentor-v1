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

import { PlayArrowRounded } from "@mui/icons-material";

const AITestForm = ({
  message,
  response,
  testing,
  onMessageChange,
  onTest,
}) => {
  return (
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

            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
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
            onChange={onMessageChange}
            placeholder="پیام خود را برای تست وارد کنید..."
          />

          <Button
            variant="contained"
            size="large"
            startIcon={<PlayArrowRounded />}
            onClick={onTest}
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
  );
};

export default AITestForm;
