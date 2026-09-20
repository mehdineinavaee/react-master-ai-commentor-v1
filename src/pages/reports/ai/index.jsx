import {
  Box,
  Card,
  CardContent,
  Chip,
  Grid,
  LinearProgress,
  Typography,
} from "@mui/material";

import {
  SmartToyRounded,
  TokenRounded,
  SpeedRounded,
  CheckCircleRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const AIReports = () => {
  const stats = [
    {
      title: "درخواست‌ها",
      value: "8,421",
      icon: SmartToyRounded,
    },
    {
      title: "Token مصرف شده",
      value: "1.84M",
      icon: TokenRounded,
    },
    {
      title: "میانگین پاسخ",
      value: "1.8s",
      icon: SpeedRounded,
    },
    {
      title: "موفق",
      value: "98.4%",
      icon: CheckCircleRounded,
    },
  ];

  return (
    <Box>
      <PageHeader
        title="گزارش AI"
        description="بررسی مصرف و عملکرد هوش مصنوعی"
        icon={SmartToyRounded}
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

      <Card
        sx={{
          mt: 2.5,
          borderRadius: 4,
          border: 1,
          borderColor: "divider",
        }}
      >
        <CardContent>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mb: 2,
            }}
          >
            <Box>
              <Typography variant="h6" fontWeight={700}>
                مصرف اعتبار
              </Typography>

              <Typography variant="body2" color="text.secondary">
                مصرف ماه جاری
              </Typography>
            </Box>

            <Chip label="72%" color="primary" />
          </Box>

          <LinearProgress
            variant="determinate"
            value={72}
            sx={{
              height: 10,
              borderRadius: 5,
            }}
          />
        </CardContent>
      </Card>
    </Box>
  );
};

export default AIReports;
