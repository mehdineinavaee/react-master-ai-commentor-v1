import { Box, Card, CardContent, Grid, Typography } from "@mui/material";

import {
  AssessmentRounded,
  AutoAwesomeRounded,
  ChatRounded,
  MessageRounded,
} from "@mui/icons-material";

import PageHeader from "../../components/PageHeader";

const Reports = () => {
  const stats = [
    {
      title: "اجرای اتوماسیون",
      value: "24,842",
      icon: AutoAwesomeRounded,
    },
    {
      title: "پیام‌ها",
      value: "18,421",
      icon: MessageRounded,
    },
    {
      title: "کامنت‌ها",
      value: "32,810",
      icon: ChatRounded,
    },
    {
      title: "درخواست AI",
      value: "8,421",
      icon: AssessmentRounded,
    },
  ];

  return (
    <Box>
      <PageHeader
        title="گزارش‌ها"
        description="گزارش عملکرد سرویس‌ها و فعالیت‌های سیستم"
        icon={AssessmentRounded}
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

      <Card
        sx={{
          mt: 2.5,
          borderRadius: 4,
          border: 1,
          borderColor: "divider",
        }}
      >
        <CardContent>
          <Typography variant="h6" fontWeight={700}>
            فعالیت هفتگی
          </Typography>

          <Box
            sx={{
              height: 280,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "text.secondary",
            }}
          >
            نمودار فعالیت در این قسمت قرار می‌گیرد
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Reports;
