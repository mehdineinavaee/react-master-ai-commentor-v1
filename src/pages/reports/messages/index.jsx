import { Box, Card, CardContent, Grid, Typography } from "@mui/material";

import {
  MessageRounded,
  SendRounded,
  ReplyRounded,
  AccessTimeRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const MessageReports = () => {
  const stats = [
    {
      title: "پیام دریافتی",
      value: "18,421",
      icon: MessageRounded,
    },
    {
      title: "پیام ارسال شده",
      value: "14,820",
      icon: SendRounded,
    },
    {
      title: "پاسخ خودکار",
      value: "9,421",
      icon: ReplyRounded,
    },
    {
      title: "زمان پاسخ",
      value: "1.8s",
      icon: AccessTimeRounded,
    },
  ];

  return (
    <Box>
      <PageHeader
        title="گزارش پیام‌ها"
        description="آمار و عملکرد پیام‌های اینستاگرام"
        icon={MessageRounded}
      />

      <Grid container spacing={2.5}>
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <Grid xs={12} sm={6} lg={3} key={item.title}>
              <Card
                sx={{
                  borderRadius: 4,
                  border: 1,
                  borderColor: "divider",
                }}
              >
                <CardContent>
                  <Icon color="primary" />

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 1.5 }}
                  >
                    {item.title}
                  </Typography>

                  <Typography variant="h4" fontWeight={800}>
                    {item.value}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

export default MessageReports;
