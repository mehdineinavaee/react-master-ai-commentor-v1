import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { MessageRounded, SendRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const conversations = [
  {
    username: "@ali_shop",
    message: "سلام، قیمت این محصول چنده؟",
  },
  {
    username: "@sara_design",
    message: "لطفاً اطلاعات بیشتری ارسال کنید.",
  },
  {
    username: "@customer_01",
    message: "آیا امکان ارسال دارید؟",
  },
];

const ActiveMessages = () => {
  return (
    <Box>
      <PageHeader
        title="گفتگوهای فعال"
        description="مشاهده و پاسخ به گفتگوهای جاری"
        icon={MessageRounded}
      />

      <Card
        sx={{
          borderRadius: 4,
          border: 1,
          borderColor: "divider",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "280px 1fr",
            },
            minHeight: 500,
          }}
        >
          <Box
            sx={{
              borderLeft: {
                md: 1,
              },
              borderColor: "divider",
            }}
          >
            {conversations.map((item) => (
              <Box
                key={item.username}
                sx={{
                  p: 2,
                  display: "flex",
                  gap: 1.5,
                  cursor: "pointer",
                  "&:hover": {
                    bgcolor: "background.default",
                  },
                }}
              >
                <Avatar>{item.username.charAt(1).toUpperCase()}</Avatar>

                <Box>
                  <Typography fontWeight={700}>{item.username}</Typography>

                  <Typography variant="caption" color="text.secondary">
                    {item.message}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Box sx={{ p: 2 }}>
              <Typography fontWeight={700}>@ali_shop</Typography>

              <Typography variant="caption" color="text.secondary">
                گفتگو
              </Typography>
            </Box>

            <Divider />

            <Box
              sx={{
                flex: 1,
                p: 3,
              }}
            >
              <Typography
                sx={{
                  bgcolor: "background.default",
                  p: 2,
                  borderRadius: 3,
                  maxWidth: 500,
                }}
              >
                سلام، قیمت این محصول چنده؟
              </Typography>
            </Box>

            <Box sx={{ p: 2 }}>
              <Stack direction="row" spacing={1}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="پیام خود را بنویسید..."
                />

                <Button variant="contained" sx={{ minWidth: 48 }}>
                  <SendRounded />
                </Button>
              </Stack>
            </Box>
          </Box>
        </Box>
      </Card>
    </Box>
  );
};

export default ActiveMessages;
