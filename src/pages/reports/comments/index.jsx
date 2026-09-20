import { Box, Card, CardContent, Grid, Typography } from "@mui/material";

import {
  ChatRounded,
  CheckCircleRounded,
  AutoAwesomeRounded,
  FlagRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const CommentReports = () => {
  const stats = [
    {
      title: "کل کامنت‌ها",
      value: "32,810",
      icon: ChatRounded,
    },
    {
      title: "پاسخ داده شده",
      value: "28,421",
      icon: CheckCircleRounded,
    },
    {
      title: "پاسخ خودکار",
      value: "21,842",
      icon: AutoAwesomeRounded,
    },
    {
      title: "نیازمند بررسی",
      value: "438",
      icon: FlagRounded,
    },
  ];

  return (
    <Box>
      <PageHeader
        title="گزارش کامنت‌ها"
        description="آمار و عملکرد کامنت‌ها"
        icon={ChatRounded}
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

export default CommentReports;
