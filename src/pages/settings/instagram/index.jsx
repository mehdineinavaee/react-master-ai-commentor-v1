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

import { Instagram, SaveRounded, SettingsRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const STORAGE_KEY = "instagram-settings";

const defaultSettings = {
  disconnectNotification: true,
  automaticAutomation: true,
  automaticMessages: true,
};

const settingItems = [
  {
    key: "disconnectNotification",
    title: "اعلان قطع اتصال",
    description: "در صورت قطع شدن اتصال حساب اینستاگرام، اعلان دریافت کنید.",
  },
  {
    key: "automaticAutomation",
    title: "اجرای خودکار اتوماسیون‌ها",
    description:
      "اتوماسیون‌های فعال به‌صورت خودکار برای حساب‌های متصل اجرا شوند.",
  },
  {
    key: "automaticMessages",
    title: "دریافت خودکار پیام‌ها",
    description:
      "پیام‌های جدید اینستاگرام به‌صورت خودکار دریافت و پردازش شوند.",
  },
];

export default function InstagramSettings() {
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
        message: "تنظیمات اینستاگرام با موفقیت ذخیره شد.",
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
        title="تنظیمات اینستاگرام"
        description="تنظیمات اتصال و عملکرد اینستاگرام"
        icon={Instagram}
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
            <Stack direction="row" spacing={2} alignItems="flex-start">
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  flexShrink: 0,
                  borderRadius: 2,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "action.hover",
                  color: "primary.main",
                }}
              >
                <SettingsRounded />
              </Box>

              <Box sx={{ minWidth: 0 }}>
                <Typography variant="h6" fontWeight={700}>
                  تنظیمات اتصال
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    mt: 0.5,
                    lineHeight: 1.8,
                  }}
                >
                  تنظیم رفتار سیستم در ارتباط با حساب‌های اینستاگرام.
                </Typography>
              </Box>
            </Stack>

            <Divider />

            <Stack spacing={1.5}>
              {settingItems.map((item) => (
                <Box
                  key={item.key}
                  sx={{
                    p: 2,
                    borderRadius: 2.5,
                    bgcolor: "action.hover",
                    border: "1px solid",
                    borderColor: "divider",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 2,
                    transition: "background-color 0.2s ease",
                    "&:hover": {
                      bgcolor: "action.selected",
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
