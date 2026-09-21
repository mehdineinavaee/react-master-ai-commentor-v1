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

      {/* Statistics */}
      <Grid container spacing={2.5}>
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <Grid
              key={item.title}
              size={{
                xs: 12,
                sm: 6,
                lg: 3,
              }}
            >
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
                    p: {
                      xs: 2.5,
                      sm: 3,
                    },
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

                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: "block", mt: 0.5 }}
                      >
                        {item.description}
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {/* AI Usage & Service Status */}
      <Grid container spacing={2.5} sx={{ mt: 0.5 }}>
        <Grid
          size={{
            xs: 12,
            md: 8,
          }}
        >
          <Card
            sx={{
              height: "100%",
              borderRadius: 3,
              border: "1px solid",
              borderColor: "divider",
              boxShadow: "none",
              overflow: "hidden",
            }}
          >
            <CardContent
              sx={{
                p: {
                  xs: 2.5,
                  sm: 3,
                },
              }}
            >
              <Stack spacing={2.5}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: {
                      xs: "flex-start",
                      sm: "center",
                    },
                    flexDirection: {
                      xs: "column",
                      sm: "row",
                    },
                    gap: 1.5,
                  }}
                >
                  <Box>
                    <Typography variant="h6" fontWeight={700}>
                      مصرف AI
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 0.5 }}
                    >
                      میزان مصرف اعتبار هوش مصنوعی
                    </Typography>
                  </Box>

                  <Chip
                    label="72% مصرف"
                    color="primary"
                    sx={{
                      borderRadius: 1.5,
                      fontWeight: 600,
                    }}
                  />
                </Box>

                <LinearProgress
                  variant="determinate"
                  value={72}
                  sx={{
                    height: 9,
                    borderRadius: 5,
                  }}
                />
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid
          size={{
            xs: 12,
            md: 4,
          }}
        >
          <Card
            sx={{
              height: "100%",
              borderRadius: 3,
              border: "1px solid",
              borderColor: "divider",
              boxShadow: "none",
              overflow: "hidden",
            }}
          >
            <CardContent
              sx={{
                p: {
                  xs: 2.5,
                  sm: 3,
                },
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
                  <SpeedRounded />
                </Box>

                <Box>
                  <Typography variant="h6" fontWeight={700}>
                    وضعیت سرویس
                  </Typography>

                  <Chip
                    label="سرویس فعال است"
                    color="success"
                    size="small"
                    sx={{
                      mt: 1.5,
                      borderRadius: 1.5,
                      fontWeight: 600,
                    }}
                  />
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AI;
