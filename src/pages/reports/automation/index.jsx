import { Box, Card, CardContent, Grid, Typography } from "@mui/material";

import {
  AutoAwesomeRounded,
  CheckCircleRounded,
  ErrorRounded,
  SpeedRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const AutomationReports = () => {
  const stats = [
    {
      title: "کل اجرا",
      value: "24,842",
      icon: AutoAwesomeRounded,
    },
    {
      title: "موفق",
      value: "23,914",
      icon: CheckCircleRounded,
    },
    {
      title: "خطا",
      value: "928",
      icon: ErrorRounded,
    },
    {
      title: "نرخ موفقیت",
      value: "96.2%",
      icon: SpeedRounded,
    },
  ];

  return (
    <Box>
      <PageHeader
        title="گزارش اتوماسیون"
        description="بررسی عملکرد اتوماسیون‌ها"
        icon={AutoAwesomeRounded}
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

export default AutomationReports;
