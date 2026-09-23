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
  CheckCircleRounded,
  Instagram,
  MessageRounded,
  PlayCircleRounded,
  SaveRounded,
  SettingsRounded,
  WifiRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import MobilePreview from "../../../components/MobilePreview";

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

const featureItems = [
  {
    key: "automaticMessages",
    title: "پیام‌ها",
    description: "دریافت خودکار پیام‌های جدید",
    icon: MessageRounded,
  },
  {
    key: "automaticAutomation",
    title: "اتوماسیون",
    description: "اجرای خودکار قوانین فعال",
    icon: PlayCircleRounded,
  },
  {
    key: "disconnectNotification",
    title: "اتصال",
    description: "اعلان هنگام قطع اتصال",
    icon: WifiRounded,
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

  const activeFeatures = featureItems.filter(
    (item) => settings[item.key],
  ).length;

  return (
    <Box>
      <PageHeader
        title="تنظیمات اینستاگرام"
        description="تنظیمات اتصال و عملکرد اینستاگرام"
        icon={Instagram}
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
            borderRadius: 3,
            border: "1px solid",
            borderColor: "divider",
            boxShadow: "none",
            overflow: "hidden",
          }}
        >
          <CardContent sx={{ p: { xs: 2.5, sm: 3, md: 4 } }}>
            <Stack spacing={3}>
              <Stack
                direction="row"
                spacing={2}
                sx={{ alignItems: "flex-start" }}
              >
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

        {/* Live Instagram Preview */}
        <Box
          sx={{
            position: {
              xs: "relative",
              lg: "sticky",
            },
            top: {
              lg: 24,
            },
            display: "flex",
            justifyContent: "center",
            order: {
              xs: -1,
              lg: 0,
            },
          }}
        >
          <MobilePreview>
            {/* Instagram Header */}
            <Box
              dir="rtl"
              sx={{
                mx: 1,
                mt: 1,
                px: 1.25,
                py: 0.9,
                display: "flex",
                alignItems: "center",
                gap: 0.75,
                borderRadius: 2.5,
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                boxShadow: "none",
              }}
            >
              <Box
                sx={{
                  width: 30,
                  height: 30,
                  flexShrink: 0,
                  borderRadius: "50%",
                  bgcolor: "common.black",
                  color: "common.white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Instagram sx={{ fontSize: 17 }} />
              </Box>

              <Box
                sx={{
                  flex: 1,
                  minWidth: 0,
                }}
              >
                <Typography
                  sx={{
                    fontSize: 11,
                    fontWeight: 700,
                    lineHeight: 1.4,
                  }}
                >
                  Instagram
                </Typography>

                <Typography
                  sx={{
                    fontSize: 9,
                    color: "text.secondary",
                    lineHeight: 1.4,
                  }}
                >
                  مدیریت اتصال و سرویس‌ها
                </Typography>
              </Box>

              <Chip
                label={activeFeatures === 3 ? "فعال" : "محدود"}
                size="small"
                sx={{
                  height: 21,
                  borderRadius: 1.5,
                  fontSize: 8,
                  fontWeight: 600,
                  color:
                    activeFeatures === 3 ? "success.main" : "text.secondary",
                  bgcolor:
                    activeFeatures === 3 ? "success.lighter" : "action.hover",
                  "& .MuiChip-label": {
                    px: 0.8,
                  },
                }}
              />
            </Box>

            {/* Account */}
            <Box
              dir="rtl"
              sx={{
                mx: 1,
                mt: 1.25,
                p: 1.5,
                borderRadius: 2.5,
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
              }}
            >
              <Stack
                direction="row"
                spacing={1}
                sx={{
                  alignItems: "center",
                }}
              >
                <Box
                  sx={{
                    width: 38,
                    height: 38,
                    flexShrink: 0,
                    borderRadius: "50%",
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 11,
                    fontWeight: 700,
                  }}
                >
                  IG
                </Box>

                <Box
                  sx={{
                    flex: 1,
                    minWidth: 0,
                    pr: 1,
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 10,
                      fontWeight: 700,
                    }}
                  >
                    حساب اینستاگرام
                  </Typography>

                  <Typography
                    sx={{
                      mt: 0.25,
                      fontSize: 8,
                      color: "text.secondary",
                    }}
                  >
                    حساب متصل
                  </Typography>
                </Box>

                <CheckCircleRounded
                  sx={{
                    fontSize: 17,
                    color: "success.main",
                  }}
                />
              </Stack>
            </Box>

            {/* Features */}
            <Box
              dir="rtl"
              sx={{
                px: 1,
                pt: 1.5,
              }}
            >
              <Typography
                sx={{
                  px: 0.5,
                  mb: 0.75,
                  fontSize: 10,
                  fontWeight: 700,
                }}
              >
                سرویس‌های فعال
              </Typography>

              <Stack spacing={1}>
                {featureItems.map((item) => {
                  const Icon = item.icon;
                  const enabled = settings[item.key];

                  return (
                    <Box
                      key={item.key}
                      sx={{
                        p: 1.15,
                        borderRadius: 2,
                        bgcolor: enabled ? "background.paper" : "action.hover",
                        border: "1px solid",
                        borderColor: "divider",
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        opacity: enabled ? 1 : 0.65,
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
                          bgcolor: enabled ? "primary.main" : "action.selected",
                          color: enabled
                            ? "primary.contrastText"
                            : "text.disabled",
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
                            mt: 0.25,
                            fontSize: 7.5,
                            color: "text.secondary",
                          }}
                        >
                          {item.description}
                        </Typography>
                      </Box>

                      <Chip
                        label={enabled ? "فعال" : "خاموش"}
                        size="small"
                        sx={{
                          height: 19,
                          borderRadius: 1.25,
                          fontSize: 7,
                          fontWeight: 600,
                          "& .MuiChip-label": {
                            px: 0.7,
                          },
                        }}
                      />
                    </Box>
                  );
                })}
              </Stack>
            </Box>

            {/* Status */}
            <Box
              dir="rtl"
              sx={{
                mx: 1,
                mt: 1.5,
                p: 1.25,
                borderRadius: 2,
                bgcolor: settings.disconnectNotification
                  ? "action.hover"
                  : "warning.lighter",
                border: "1px solid",
                borderColor: "divider",
              }}
            >
              <Stack
                direction="row"
                sx={{
                  alignItems: "center",
                }}
              >
                <CheckCircleRounded
                  sx={{
                    flexShrink: 0,
                    fontSize: 14,
                    color: settings.disconnectNotification
                      ? "success.main"
                      : "warning.main",
                  }}
                />

                <Typography
                  sx={{
                    ml: 1,
                    fontSize: 8,
                    fontWeight: 600,
                  }}
                >
                  {settings.disconnectNotification
                    ? "نظارت بر اتصال فعال است"
                    : "اعلان قطع اتصال غیرفعال است"}
                </Typography>
              </Stack>

              <Typography
                sx={{
                  mt: 0.5,
                  fontSize: 7.5,
                  lineHeight: 1.7,
                  color: "text.secondary",
                }}
              >
                وضعیت سرویس‌ها با تنظیمات فعلی شما نمایش داده می‌شود.
              </Typography>
            </Box>
          </MobilePreview>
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
