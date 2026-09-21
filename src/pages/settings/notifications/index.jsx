import { useEffect, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Snackbar,
  Stack,
  Switch,
  Typography,
} from "@mui/material";

import { NotificationsActiveRounded, SaveRounded } from "@mui/icons-material";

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

  return (
    <Box>
      <PageHeader
        title="تنظیمات اعلان‌ها"
        description="انتخاب اعلان‌هایی که دریافت می‌کنید"
        icon={NotificationsActiveRounded}
      />

      <Card
        sx={{
          maxWidth: 900,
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
                    inputProps={{
                      "aria-label": item.title,
                    }}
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
