import { useEffect, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import {
  CheckCircleRounded,
  LanguageRounded,
  SaveRounded,
  ScheduleRounded,
  SettingsRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const STORAGE_KEY = "general-settings";

const defaultSettings = {
  systemName: "Instagram Automation",
  language: "fa",
  timezone: "Asia/Tehran",
};

const languageLabels = {
  fa: "فارسی",
  en: "English",
};

const timezoneLabels = {
  "Asia/Tehran": "تهران",
  "Asia/Baku": "باکو",
  UTC: "UTC",
};

export default function GeneralSettings() {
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

  const handleChange = (event) => {
    const { name, value } = event.target;

    setSettings((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));

      setSnackbar({
        open: true,
        message: "تنظیمات عمومی با موفقیت ذخیره شد.",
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
        title="تنظیمات عمومی"
        description="تنظیمات عمومی سامانه"
        icon={SettingsRounded}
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
        {/* Settings Form */}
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
                  تنظیمات اصلی
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.5 }}
                >
                  اطلاعات پایه و تنظیمات پیش‌فرض سامانه را مدیریت کنید.
                </Typography>
              </Box>

              <Divider />

              <TextField
                name="systemName"
                label="نام سامانه"
                value={settings.systemName}
                onChange={handleChange}
                fullWidth
              />

              <FormControl fullWidth>
                <InputLabel id="general-language-label">
                  زبان پیش‌فرض
                </InputLabel>

                <Select
                  labelId="general-language-label"
                  name="language"
                  value={settings.language}
                  label="زبان پیش‌فرض"
                  onChange={handleChange}
                >
                  <MenuItem value="fa">فارسی</MenuItem>
                  <MenuItem value="en">English</MenuItem>
                </Select>
              </FormControl>

              <FormControl fullWidth>
                <InputLabel id="general-timezone-label">منطقه زمانی</InputLabel>

                <Select
                  labelId="general-timezone-label"
                  name="timezone"
                  value={settings.timezone}
                  label="منطقه زمانی"
                  onChange={handleChange}
                  startAdornment={
                    <ScheduleRounded
                      sx={{
                        mr: 1,
                        color: "text.secondary",
                      }}
                    />
                  }
                >
                  <MenuItem value="Asia/Tehran">تهران</MenuItem>
                  <MenuItem value="Asia/Baku">باکو</MenuItem>
                  <MenuItem value="UTC">UTC</MenuItem>
                </Select>
              </FormControl>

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

        {/* Live Summary */}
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
            <CardContent
              sx={{
                p: 2.5,
              }}
            >
              <Stack spacing={2.5}>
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
                    <SettingsRounded fontSize="small" />
                  </Box>

                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      sx={{
                        fontSize: 14,
                        fontWeight: 700,
                      }}
                    >
                      وضعیت تنظیمات
                    </Typography>

                    <Typography
                      sx={{
                        mt: 0.25,
                        fontSize: 11,
                        color: "text.secondary",
                      }}
                    >
                      پیش‌نمایش تنظیمات فعلی
                    </Typography>
                  </Box>
                </Box>

                <Divider />

                {/* System Name */}
                <Box>
                  <Typography
                    sx={{
                      mb: 0.75,
                      fontSize: 10,
                      color: "text.secondary",
                    }}
                  >
                    نام سامانه
                  </Typography>

                  <Box
                    sx={{
                      p: 1.25,
                      borderRadius: 2,
                      bgcolor: "action.hover",
                      border: "1px solid",
                      borderColor: "divider",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: 12,
                        fontWeight: 700,
                        wordBreak: "break-word",
                      }}
                    >
                      {settings.systemName || "بدون نام"}
                    </Typography>
                  </Box>
                </Box>

                {/* Language */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 1,
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <LanguageRounded
                      sx={{
                        fontSize: 18,
                        color: "text.secondary",
                      }}
                    />

                    <Typography
                      sx={{
                        fontSize: 11,
                        color: "text.secondary",
                      }}
                    >
                      زبان پیش‌فرض
                    </Typography>
                  </Box>

                  <Chip
                    label={languageLabels[settings.language]}
                    size="small"
                    sx={{
                      height: 24,
                      borderRadius: 1.5,
                      fontSize: 9,
                      fontWeight: 600,
                      "& .MuiChip-label": {
                        px: 1,
                      },
                    }}
                  />
                </Box>

                {/* Timezone */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 1,
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <ScheduleRounded
                      sx={{
                        fontSize: 18,
                        color: "text.secondary",
                      }}
                    />

                    <Typography
                      sx={{
                        fontSize: 11,
                        color: "text.secondary",
                      }}
                    >
                      منطقه زمانی
                    </Typography>
                  </Box>

                  <Chip
                    label={timezoneLabels[settings.timezone]}
                    size="small"
                    sx={{
                      height: 24,
                      borderRadius: 1.5,
                      fontSize: 9,
                      fontWeight: 600,
                      "& .MuiChip-label": {
                        px: 1,
                      },
                    }}
                  />
                </Box>

                <Divider />

                {/* Status */}
                <Box
                  sx={{
                    p: 1.25,
                    borderRadius: 2,
                    bgcolor: "action.hover",
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <CheckCircleRounded
                    sx={{
                      fontSize: 18,
                      color: "success.main",
                    }}
                  />

                  <Typography
                    sx={{
                      fontSize: 10,
                      color: "text.secondary",
                      lineHeight: 1.6,
                    }}
                  >
                    تغییرات تنظیمات به‌صورت زنده در این بخش نمایش داده می‌شوند.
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
