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
  Switch,
  TextField,
  Typography,
} from "@mui/material";

import { AutoAwesomeRounded, SaveRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const STORAGE_KEY = "ai-settings";

const defaultSettings = {
  model: "default",
  maxResponseLength: 500,
  enabled: true,
};

export default function AISettings() {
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
      [name]: name === "maxResponseLength" ? Number(value) : value,
    }));
  };

  const handleEnabledChange = (event) => {
    setSettings((prev) => ({
      ...prev,
      enabled: event.target.checked,
    }));
  };

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));

      setSnackbar({
        open: true,
        message: "تنظیمات هوش مصنوعی با موفقیت ذخیره شد.",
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
        title="تنظیمات هوش مصنوعی"
        description="مدیریت مدل و رفتار هوش مصنوعی"
        icon={AutoAwesomeRounded}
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
                <AutoAwesomeRounded />
              </Box>

              <Box sx={{ minWidth: 0 }}>
                <Typography variant="h6" fontWeight={700}>
                  تنظیمات AI
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    mt: 0.5,
                    lineHeight: 1.8,
                  }}
                >
                  تنظیم مدل مورد استفاده برای پاسخ‌گویی هوشمند.
                </Typography>
              </Box>
            </Stack>

            <Divider />

            <FormControl fullWidth>
              <InputLabel id="ai-model-label">مدل هوش مصنوعی</InputLabel>

              <Select
                labelId="ai-model-label"
                name="model"
                value={settings.model}
                label="مدل هوش مصنوعی"
                onChange={handleChange}
              >
                <MenuItem value="default">مدل پیش‌فرض</MenuItem>

                <MenuItem value="advanced">مدل پیشرفته</MenuItem>
              </Select>
            </FormControl>

            <TextField
              name="maxResponseLength"
              label="حداکثر طول پاسخ"
              type="number"
              value={settings.maxResponseLength}
              onChange={handleChange}
              fullWidth
              slotProps={{
                htmlInput: {
                  min: 1,
                  max: 10000,
                  dir: "ltr",
                },
              }}
              helperText="حداکثر تعداد کاراکتر پاسخ تولیدشده."
            />

            <Box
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
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="body1" fontWeight={600}>
                  فعال‌سازی پاسخ‌گویی هوشمند
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    mt: 0.5,
                    lineHeight: 1.7,
                  }}
                >
                  در صورت فعال بودن، سیستم می‌تواند پاسخ‌های هوشمند تولید کند.
                </Typography>
              </Box>

              <Switch
                checked={settings.enabled}
                onChange={handleEnabledChange}
                color="primary"
                inputProps={{
                  "aria-label": "فعال‌سازی پاسخ‌گویی هوشمند",
                }}
              />
            </Box>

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
