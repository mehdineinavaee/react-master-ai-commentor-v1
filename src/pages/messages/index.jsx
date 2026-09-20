import { Box, Card, CardContent, Grid, Typography } from "@mui/material";

import {
  MessageRounded,
  SendRounded,
  ForumRounded,
  ScheduleRounded,
} from "@mui/icons-material";

import PageHeader from "../../components/PageHeader";

const Messages = () => {
  const stats = [
    {
      title: "کل پیام‌ها",
      value: "8,421",
      icon: MessageRounded,
    },
    {
      title: "پیام‌های امروز",
      value: "328",
      icon: SendRounded,
    },
    {
      title: "گفتگوهای فعال",
      value: "84",
      icon: ForumRounded,
    },
    {
      title: "در انتظار پاسخ",
      value: "21",
      icon: ScheduleRounded,
    },
  ];

  return (
    <Box>
      <PageHeader
        title="پیام‌ها"
        description="مدیریت پیام‌ها و گفتگوهای اینستاگرام"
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
                    sx={{ mt: 2 }}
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

export default Messages;
