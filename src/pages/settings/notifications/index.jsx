import { useEffect, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Snackbar,
  Stack,
  Switch,
  Typography,
} from "@mui/material";

import {
  AutoAwesomeRounded,
  CheckCircleRounded,
  CommentRounded,
  MarkEmailUnreadRounded,
  NotificationsActiveRounded,
  NotificationsNoneRounded,
  PlayCircleRounded,
  SaveRounded,
  ShoppingBagRounded,
  SubscriptionsRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const STORAGE_KEY = "notification-settings";

const defaultSettings = {
  automation: true,
  messages: true,
  comments: true,
  subscription: true,
  marketing: false,
};

const notificationItems = [
  {
    key: "automation",
    title: "اعلان اجرای اتوماسیون‌ها",
    description: "هنگام اجرای موفق یا ناموفق اتوماسیون‌ها اطلاع‌رسانی شود.",
  },
  {
    key: "messages",
    title: "اعلان پیام‌های جدید",
    description: "هنگام دریافت پیام جدید اعلان دریافت کنید.",
  },
  {
    key: "comments",
    title: "اعلان کامنت‌های جدید",
    description: "هنگام دریافت کامنت جدید اعلان دریافت کنید.",
  },
  {
    key: "subscription",
    title: "اعلان وضعیت اشتراک",
    description: "درباره وضعیت و زمان پایان اشتراک اطلاع‌رسانی شود.",
  },
  {
    key: "marketing",
    title: "اعلان‌های تبلیغاتی",
    description: "پیشنهادها، اخبار و اطلاعیه‌های تبلیغاتی دریافت شود.",
  },
];

const previewNotifications = [
  {
    key: "messages",
    title: "پیام جدید",
    description: "یک پیام جدید از کاربر دریافت شد.",
    time: "همین الان",
    icon: MarkEmailUnreadRounded,
  },
  {
    key: "comments",
    title: "کامنت جدید",
    description: "یک کامنت جدید روی پست شما ثبت شد.",
    time: "۲ دقیقه پیش",
    icon: CommentRounded,
  },
  {
    key: "automation",
    title: "اتوماسیون اجرا شد",
    description: "اتوماسیون پاسخ خودکار با موفقیت اجرا شد.",
    time: "۵ دقیقه پیش",
    icon: PlayCircleRounded,
  },
  {
    key: "subscription",
    title: "وضعیت اشتراک",
    description: "اشتراک شما به‌زودی تمدید می‌شود.",
    time: "امروز",
    icon: SubscriptionsRounded,
  },
  {
    key: "marketing",
    title: "پیشنهاد جدید",
    description: "یک پیشنهاد جدید برای شما آماده شده است.",
    time: "امروز",
    icon: ShoppingBagRounded,
  },
];

export default function NotificationSettings() {
  const [settings, setSettings] = useState(defaultSettings);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  useEffect(() => {
    try {
      const savedSettings = localStorage.getItem(STORAGE_KEY);

      if (savedSettings) {
        setSettings({
          ...defaultSettings,
          ...JSON.parse(savedSettings),
        });
      }
    } catch {
      setSettings(defaultSettings);
    }
  }, []);

  const handleChange = (key) => (event) => {
    setSettings((prev) => ({
      ...prev,
      [key]: event.target.checked,
    }));
  };

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));

      setSnackbar({
        open: true,
        message: "تنظیمات اعلان‌ها با موفقیت ذخیره شد.",
        severity: "success",
      });
    } catch {
      setSnackbar({
        open: true,
        message: "ذخیره تنظیمات انجام نشد.",
        severity: "error",
      });
    }
  };

  const handleCloseSnackbar = (_, reason) => {
    if (reason === "clickaway") {
      return;
    }

    setSnackbar((prev) => ({
      ...prev,
      open: false,
    }));
  };

  const activeCount = notificationItems.filter(
    (item) => settings[item.key],
  ).length;

  const visibleNotifications = previewNotifications.filter(
    (item) => settings[item.key],
  );

  return (
    <Box>
      <PageHeader
        title="تنظیمات اعلان‌ها"
        description="انتخاب اعلان‌هایی که دریافت می‌کنید"
        icon={NotificationsActiveRounded}
      />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(0, 900px) 340px",
          },
          gap: {
            xs: 3,
            lg: 5,
          },
          alignItems: "start",
        }}
      >
        {/* Settings */}
        <Card
          sx={{
            width: "100%",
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
                  اعلان‌ها
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.5 }}
                >
                  مشخص کنید برای چه رویدادهایی اعلان دریافت کنید.
                </Typography>
              </Box>

              <Divider />

              <Stack spacing={1}>
                {notificationItems.map((item) => (
                  <Box
                    key={item.key}
                    sx={{
                      p: 2,
                      borderRadius: 2.5,
                      border: "1px solid",
                      borderColor: "divider",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 2,
                      transition: "background-color 0.2s ease",
                      "&:hover": {
                        bgcolor: "action.hover",
                      },
                    }}
                  >
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="body1" fontWeight={600}>
                        {item.title}
                      </Typography>

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          mt: 0.5,
                          lineHeight: 1.7,
                        }}
                      >
                        {item.description}
                      </Typography>
                    </Box>

                    <Switch
                      checked={settings[item.key]}
                      onChange={handleChange(item.key)}
                      color="primary"
                    />
                  </Box>
                ))}
              </Stack>

              <Divider />

              <Button
                variant="contained"
                size="large"
                startIcon={<SaveRounded />}
                onClick={handleSave}
                sx={{
                  alignSelf: "flex-start",
                  borderRadius: 2.5,
                  px: 2.5,
                  fontWeight: 600,
                  boxShadow: "none",
                  "&:hover": {
                    boxShadow: "none",
                  },
                }}
              >
                ذخیره تنظیمات
              </Button>
            </Stack>
          </CardContent>
        </Card>

        {/* Live Notification Center */}
        <Box
          sx={{
            position: {
              xs: "relative",
              lg: "sticky",
            },
            top: {
              lg: 24,
            },
            order: {
              xs: -1,
              lg: 0,
            },
          }}
        >
          <Card
            sx={{
              borderRadius: 3,
              border: "1px solid",
              borderColor: "divider",
              boxShadow: "none",
              overflow: "hidden",
            }}
          >
            <CardContent sx={{ p: 2.5 }}>
              <Stack spacing={2}>
                {/* Header */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.25,
                  }}
                >
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      flexShrink: 0,
                      borderRadius: 2,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      bgcolor: "primary.main",
                      color: "primary.contrastText",
                    }}
                  >
                    <NotificationsActiveRounded fontSize="small" />
                  </Box>

                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography
                      sx={{
                        fontSize: 14,
                        fontWeight: 700,
                      }}
                    >
                      مرکز اعلان‌ها
                    </Typography>

                    <Typography
                      sx={{
                        mt: 0.25,
                        fontSize: 10,
                        color: "text.secondary",
                      }}
                    >
                      پیش‌نمایش اعلان‌های فعال
                    </Typography>
                  </Box>

                  <Chip
                    label={`${activeCount} فعال`}
                    size="small"
                    sx={{
                      height: 23,
                      borderRadius: 1.5,
                      fontSize: 8,
                      fontWeight: 600,
                      "& .MuiChip-label": {
                        px: 0.8,
                      },
                    }}
                  />
                </Box>

                <Divider />

                {/* Notifications */}
                {visibleNotifications.length > 0 ? (
                  <Stack spacing={1}>
                    {visibleNotifications.map((item) => {
                      const Icon = item.icon;

                      return (
                        <Box
                          key={item.key}
                          sx={{
                            p: 1.25,
                            borderRadius: 2,
                            bgcolor: "action.hover",
                            display: "flex",
                            alignItems: "flex-start",
                            gap: 1,
                          }}
                        >
                          <Box
                            sx={{
                              width: 30,
                              height: 30,
                              flexShrink: 0,
                              borderRadius: 1.5,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              bgcolor: "background.paper",
                              color: "primary.main",
                              border: "1px solid",
                              borderColor: "divider",
                            }}
                          >
                            <Icon sx={{ fontSize: 16 }} />
                          </Box>

                          <Box
                            sx={{
                              flex: 1,
                              minWidth: 0,
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: 9,
                                fontWeight: 700,
                              }}
                            >
                              {item.title}
                            </Typography>

                            <Typography
                              sx={{
                                mt: 0.35,
                                fontSize: 8,
                                lineHeight: 1.7,
                                color: "text.secondary",
                              }}
                            >
                              {item.description}
                            </Typography>

                            <Typography
                              sx={{
                                mt: 0.4,
                                fontSize: 7,
                                color: "text.disabled",
                              }}
                            >
                              {item.time}
                            </Typography>
                          </Box>
                        </Box>
                      );
                    })}
                  </Stack>
                ) : (
                  <Box
                    sx={{
                      py: 4,
                      textAlign: "center",
                    }}
                  >
                    <NotificationsNoneRounded
                      sx={{
                        fontSize: 38,
                        color: "text.disabled",
                        mb: 1,
                      }}
                    />

                    <Typography
                      sx={{
                        fontSize: 10,
                        fontWeight: 600,
                      }}
                    >
                      هیچ اعلانی فعال نیست
                    </Typography>

                    <Typography
                      sx={{
                        mt: 0.5,
                        fontSize: 8,
                        color: "text.secondary",
                      }}
                    >
                      برای نمایش اعلان‌ها حداقل یک مورد را فعال کنید.
                    </Typography>
                  </Box>
                )}

                <Divider />

                {/* Status */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.75,
                  }}
                >
                  {activeCount > 0 ? (
                    <CheckCircleRounded
                      sx={{
                        fontSize: 15,
                        color: "success.main",
                      }}
                    />
                  ) : (
                    <NotificationsNoneRounded
                      sx={{
                        fontSize: 15,
                        color: "text.disabled",
                      }}
                    />
                  )}

                  <Typography
                    sx={{
                      fontSize: 8,
                      color: activeCount > 0 ? "success.main" : "text.disabled",
                    }}
                  >
                    {activeCount > 0
                      ? `${activeCount} نوع اعلان فعال است`
                      : "تمام اعلان‌ها غیرفعال هستند"}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.75,
                  }}
                >
                  <AutoAwesomeRounded
                    sx={{
                      fontSize: 14,
                      color: "text.secondary",
                    }}
                  />

                  <Typography
                    sx={{
                      fontSize: 8,
                      color: "text.secondary",
                    }}
                  >
                    این بخش با تغییر گزینه‌ها به‌صورت زنده به‌روزرسانی می‌شود.
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Box>
      </Box>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3500}
        onClose={handleCloseSnackbar}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
