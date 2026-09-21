import { useEffect, useState } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Grid,
  IconButton,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  AssessmentRounded,
  AutoAwesomeRounded,
  ChatRounded,
  MessageRounded,
  SaveRounded,
  SettingsRounded,
} from "@mui/icons-material";

import PageHeader from "../../components/PageHeader";

const STORAGE_KEY = "reports-settings";

const defaultStats = [
  {
    id: "automation",
    title: "اجرای اتوماسیون",
    value: 24842,
    icon: AutoAwesomeRounded,
  },
  {
    id: "messages",
    title: "پیام‌ها",
    value: 18421,
    icon: MessageRounded,
  },
  {
    id: "comments",
    title: "کامنت‌ها",
    value: 32810,
    icon: ChatRounded,
  },
  {
    id: "ai",
    title: "درخواست AI",
    value: 8421,
    icon: AssessmentRounded,
  },
];

const defaultWeeklyActivity = [
  { day: "شنبه", value: 420 },
  { day: "یکشنبه", value: 680 },
  { day: "دوشنبه", value: 540 },
  { day: "سه‌شنبه", value: 820 },
  { day: "چهارشنبه", value: 710 },
  { day: "پنجشنبه", value: 920 },
  { day: "جمعه", value: 640 },
];

const Reports = () => {
  const [stats, setStats] = useState(defaultStats);
  const [weeklyActivity, setWeeklyActivity] = useState(defaultWeeklyActivity);
  const [showSettings, setShowSettings] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);

      if (!stored) return;

      const parsed = JSON.parse(stored);

      if (parsed.stats) {
        setStats(
          defaultStats.map((item) => {
            const storedItem = parsed.stats.find((stat) => stat.id === item.id);

            return storedItem ? { ...item, value: storedItem.value } : item;
          }),
        );
      }

      if (parsed.weeklyActivity) {
        setWeeklyActivity(
          defaultWeeklyActivity.map((item) => {
            const storedItem = parsed.weeklyActivity.find(
              (activity) => activity.day === item.day,
            );

            return storedItem ? { ...item, value: storedItem.value } : item;
          }),
        );
      }
    } catch (error) {
      console.error("خطا در خواندن گزارش‌ها:", error);
    }
  }, []);

  const handleStatChange = (id, value) => {
    const numericValue = Math.max(0, Number(value.replace(/[^0-9]/g, "")) || 0);

    setStats((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, value: numericValue } : item,
      ),
    );

    setSaved(false);
  };

  const handleActivityChange = (day, value) => {
    const numericValue = Math.max(0, Number(value.replace(/[^0-9]/g, "")) || 0);

    setWeeklyActivity((prev) =>
      prev.map((item) =>
        item.day === day ? { ...item, value: numericValue } : item,
      ),
    );

    setSaved(false);
  };

  const handleSave = () => {
    const data = {
      stats: stats.map(({ id, value }) => ({
        id,
        value,
      })),
      weeklyActivity,
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

    setSaved(true);
  };

  const maxActivity = Math.max(...weeklyActivity.map((item) => item.value), 1);

  const totalActivity = weeklyActivity.reduce(
    (total, item) => total + item.value,
    0,
  );

  return (
    <Box>
      <PageHeader
        title="گزارش‌ها"
        description="گزارش عملکرد سرویس‌ها و فعالیت‌های سیستم"
        icon={AssessmentRounded}
        action={
          <Button
            variant={showSettings ? "outlined" : "contained"}
            size="large"
            startIcon={<SettingsRounded />}
            onClick={() => setShowSettings((prev) => !prev)}
            sx={{
              borderRadius: 2.5,
              px: 2,
              fontWeight: 600,
              boxShadow: "none",
              "&:hover": {
                boxShadow: "none",
              },
            }}
          >
            {showSettings ? "بستن تنظیمات" : "تنظیم گزارش"}
          </Button>
        }
      />

      <Grid container spacing={2.5}>
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <Grid key={item.id} size={{ xs: 12, sm: 6, lg: 3 }}>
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
                        {item.value.toLocaleString("fa-IR")}
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {showSettings && (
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
            <Stack spacing={3}>
              <Box>
                <Typography variant="h6" fontWeight={700}>
                  تنظیم داده‌های گزارش
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.5 }}
                >
                  مقادیر آماری و فعالیت روزانه را تنظیم کنید.
                </Typography>
              </Box>

              <Divider />

              <Box>
                <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2 }}>
                  آمار کلی
                </Typography>

                <Grid container spacing={2}>
                  {stats.map((item) => (
                    <Grid key={item.id} size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        type="number"
                        label={item.title}
                        value={item.value}
                        onChange={(event) =>
                          handleStatChange(item.id, event.target.value)
                        }
                        slotProps={{
                          htmlInput: {
                            min: 0,
                          },
                        }}
                      />
                    </Grid>
                  ))}
                </Grid>
              </Box>

              <Box>
                <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2 }}>
                  فعالیت هفتگی
                </Typography>

                <Grid container spacing={2}>
                  {weeklyActivity.map((item) => (
                    <Grid key={item.day} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                      <TextField
                        fullWidth
                        type="number"
                        label={item.day}
                        value={item.value}
                        onChange={(event) =>
                          handleActivityChange(item.day, event.target.value)
                        }
                        slotProps={{
                          htmlInput: {
                            min: 0,
                          },
                        }}
                      />
                    </Grid>
                  ))}
                </Grid>
              </Box>

              <Divider />

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1.5}
                sx={{
                  alignItems: { xs: "stretch", sm: "center" },
                }}
              >
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<SaveRounded />}
                  onClick={handleSave}
                  sx={{
                    alignSelf: {
                      xs: "stretch",
                      sm: "flex-start",
                    },
                    borderRadius: 2.5,
                    px: 2.5,
                    fontWeight: 600,
                    boxShadow: "none",
                    "&:hover": {
                      boxShadow: "none",
                    },
                  }}
                >
                  ذخیره گزارش
                </Button>

                {saved && (
                  <Typography
                    variant="body2"
                    color="success.main"
                    fontWeight={600}
                  >
                    اطلاعات با موفقیت ذخیره شد.
                  </Typography>
                )}
              </Stack>
            </Stack>
          </CardContent>
        </Card>
      )}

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
          <Stack spacing={3}>
            <Box
              sx={{
                display: "flex",
                alignItems: {
                  xs: "flex-start",
                  sm: "center",
                },
                justifyContent: "space-between",
                flexDirection: {
                  xs: "column",
                  sm: "row",
                },
                gap: 1.5,
              }}
            >
              <Box>
                <Typography variant="h6" fontWeight={700}>
                  فعالیت هفتگی
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.5 }}
                >
                  میزان فعالیت سیستم در طول هفته
                </Typography>
              </Box>

              <Box
                sx={{
                  px: 1.5,
                  py: 0.75,
                  borderRadius: 1.5,
                  bgcolor: "action.hover",
                }}
              >
                <Typography variant="body2" fontWeight={700}>
                  مجموع: {totalActivity.toLocaleString("fa-IR")}
                </Typography>
              </Box>
            </Box>

            <Divider />

            <Box
              sx={{
                height: 320,
                display: "flex",
                alignItems: "stretch",
                gap: { xs: 1, sm: 2 },
                pt: 2,
              }}
            >
              {weeklyActivity.map((item) => {
                const height = (item.value / maxActivity) * 100;

                return (
                  <Box
                    key={item.day}
                    sx={{
                      flex: 1,
                      minWidth: 0,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "flex-end",
                    }}
                  >
                    <Typography
                      variant="caption"
                      fontWeight={600}
                      sx={{
                        mb: 1,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item.value.toLocaleString("fa-IR")}
                    </Typography>

                    <Box
                      sx={{
                        width: "100%",
                        maxWidth: 48,
                        flex: 1,
                        display: "flex",
                        alignItems: "flex-end",
                        bgcolor: "action.hover",
                        borderRadius: 2,
                        overflow: "hidden",
                      }}
                    >
                      <Tooltip
                        title={`${item.day}: ${item.value.toLocaleString("fa-IR")}`}
                      >
                        <Box
                          sx={{
                            width: "100%",
                            height: `${height}%`,
                            minHeight: item.value > 0 ? 6 : 0,
                            bgcolor: "primary.main",
                            borderRadius: 2,
                            transition: "height 0.3s ease",
                            cursor: "default",
                            "&:hover": {
                              opacity: 0.85,
                            },
                          }}
                        />
                      </Tooltip>
                    </Box>

                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{
                        mt: 1.25,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item.day}
                    </Typography>
                  </Box>
                );
              })}
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Reports;
