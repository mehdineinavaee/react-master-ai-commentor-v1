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
  AutoAwesomeRounded,
  PsychologyRounded,
  MenuBookRounded,
  SpeedRounded,
} from "@mui/icons-material";

import PageHeader from "../../components/PageHeader";

const stats = [
  {
    title: "درخواست‌های AI",
    value: "1,248",
    description: "در این ماه",
    icon: SmartToyRounded,
  },
  {
    title: "اتوماسیون هوشمند",
    value: "18",
    description: "فعال",
    icon: AutoAwesomeRounded,
  },
  {
    title: "مدل فعال",
    value: "GPT",
    description: "مدل پردازش",
    icon: PsychologyRounded,
  },
  {
    title: "دانش ثبت شده",
    value: "86",
    description: "منبع دانش",
    icon: MenuBookRounded,
  },
];

const AI = () => {
  return (
    <Box>
      <PageHeader
        title="هوش مصنوعی"
        description="مدیریت و کنترل قابلیت‌های هوشمند سیستم"
        icon={SmartToyRounded}
      />

      <Grid container spacing={2.5}>
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <Grid xs={12} sm={6} lg={3} key={item.title}>
              <Card
                sx={{
                  height: "100%",
                  borderRadius: 4,
                  border: 1,
                  borderColor: "divider",
                }}
              >
                <CardContent>
                  <Box
                    sx={{
                      width: 46,
                      height: 46,
                      borderRadius: 3,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      bgcolor: "primary.main",
                      color: "primary.contrastText",
                      mb: 2,
                    }}
                  >
                    <Icon />
                  </Box>

                  <Typography variant="body2" color="text.secondary">
                    {item.title}
                  </Typography>

                  <Typography variant="h4" fontWeight={800} sx={{ my: 0.5 }}>
                    {item.value}
                  </Typography>

                  <Typography variant="caption" color="text.secondary">
                    {item.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <Grid container spacing={2.5} sx={{ mt: 0.5 }}>
        <Grid xs={12} md={8}>
          <Card
            sx={{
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
                  alignItems: "center",
                  mb: 2,
                }}
              >
                <Box>
                  <Typography variant="h6" fontWeight={700}>
                    مصرف AI
                  </Typography>

                  <Typography variant="body2" color="text.secondary">
                    میزان مصرف اعتبار هوش مصنوعی
                  </Typography>
                </Box>

                <Chip label="72% مصرف" color="primary" />
              </Box>

              <LinearProgress
                variant="determinate"
                value={72}
                sx={{
                  height: 9,
                  borderRadius: 5,
                }}
              />
            </CardContent>
          </Card>
        </Grid>

        <Grid xs={12} md={4}>
          <Card
            sx={{
              height: "100%",
              borderRadius: 4,
              border: 1,
              borderColor: "divider",
            }}
          >
            <CardContent>
              <SpeedRounded color="primary" />

              <Typography variant="h6" fontWeight={700} sx={{ mt: 1 }}>
                وضعیت سرویس
              </Typography>

              <Chip
                label="سرویس فعال است"
                color="success"
                size="small"
                sx={{ mt: 2 }}
              />
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AI;
