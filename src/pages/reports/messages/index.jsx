import { Box, Card, CardContent, Grid, Stack, Typography } from "@mui/material";

import {
  AccessTimeRounded,
  MessageRounded,
  ReplyRounded,
  SendRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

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

const MessageReports = () => {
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
            <Grid key={item.title} size={{ xs: 12, sm: 6, lg: 3 }}>
              <Card
                sx={{
                  height: "100%",
                  borderRadius: 3,
                  border: "1px solid",
                  borderColor: "divider",
                  boxShadow: "none",
                  overflow: "hidden",
                  transition: "border-color 0.2s ease",
                  "&:hover": {
                    borderColor: "primary.main",
                  },
                }}
              >
                <CardContent
                  sx={{
                    p: { xs: 2.5, sm: 3 },
                  }}
                >
                  <Stack spacing={2}>
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: 2,
                        bgcolor: "action.hover",
                        color: "primary.main",
                      }}
                    >
                      <Icon />
                    </Box>

                    <Box>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mb: 0.5 }}
                      >
                        {item.title}
                      </Typography>

                      <Typography
                        variant="h4"
                        fontWeight={800}
                        sx={{
                          lineHeight: 1.2,
                        }}
                      >
                        {item.value}
                      </Typography>
                    </Box>
                  </Stack>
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
