import {
  Box,
  Card,
  CardContent,
  Chip,
  Grid,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";

import {
  CheckCircleRounded,
  SmartToyRounded,
  SpeedRounded,
  TokenRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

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

const AIReports = () => {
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
                <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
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

      <Card
        sx={{
          mt: 2.5,
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          boxShadow: "none",
          overflow: "hidden",
        }}
      >
        <CardContent sx={{ p: { xs: 2.5, sm: 3, md: 4 } }}>
          <Stack spacing={2}>
            <Box
              sx={{
                display: "flex",
                alignItems: {
                  xs: "flex-start",
                  sm: "center",
                },
                justifyContent: "space-between",
                gap: 1.5,
              }}
            >
              <Box>
                <Typography variant="h6" fontWeight={700}>
                  مصرف اعتبار
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.5 }}
                >
                  مصرف ماه جاری
                </Typography>
              </Box>

              <Chip
                label="72%"
                color="primary"
                size="small"
                sx={{
                  borderRadius: 1.5,
                  fontWeight: 700,
                }}
              />
            </Box>

            <LinearProgress
              variant="determinate"
              value={72}
              sx={{
                height: 10,
                borderRadius: 5,
              }}
            />
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AIReports;
