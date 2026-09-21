import { useEffect, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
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
  LanguageRounded,
  SaveRounded,
  SettingsRounded,
  ScheduleRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const STORAGE_KEY = "general-settings";

const defaultSettings = {
  systemName: "Instagram Automation",
  language: "fa",
  timezone: "Asia/Tehran",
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
              <InputLabel id="general-language-label">زبان پیش‌فرض</InputLabel>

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
                startAdornment={<ScheduleRounded sx={{ mr: 1 }} />}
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
