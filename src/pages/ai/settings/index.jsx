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
  Slider,
  Snackbar,
  Stack,
  Switch,
  Typography,
} from "@mui/material";

import { SaveRounded, SettingsRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const STORAGE_KEY = "ai-settings";

const defaultSettings = {
  model: "gpt",
  creativity: 60,
  enabled: true,
};

const AISettings = () => {
  const [settings, setSettings] = useState(defaultSettings);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const storedSettings = localStorage.getItem(STORAGE_KEY);

      if (storedSettings) {
        const parsedSettings = JSON.parse(storedSettings);

        setSettings({
          ...defaultSettings,
          ...parsedSettings,
        });
      }
    } catch (error) {
      console.error("خطا در خواندن تنظیمات AI:", error);
    }
  }, []);

  const handleChange = (key, value) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));

    setSaved(false);
  };

  const handleSave = () => {
    setSaving(true);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));

      setSaved(true);
    } catch (error) {
      console.error("خطا در ذخیره تنظیمات AI:", error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box>
      <PageHeader
        title="تنظیمات AI"
        description="تنظیم مدل و رفتار هوش مصنوعی"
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
                مدل هوش مصنوعی
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.5 }}
              >
                مدل مورد استفاده برای پردازش درخواست‌ها را انتخاب کنید.
              </Typography>
            </Box>

            <Divider />

            <FormControl fullWidth>
              <InputLabel id="ai-model-label">مدل</InputLabel>

              <Select
                labelId="ai-model-label"
                value={settings.model}
                label="مدل"
                onChange={(event) => handleChange("model", event.target.value)}
              >
                <MenuItem value="gpt">GPT</MenuItem>
                <MenuItem value="gemini">Gemini</MenuItem>
                <MenuItem value="claude">Claude</MenuItem>
              </Select>
            </FormControl>

            <Box>
              <Stack
                direction="row"
                sx={{
                  mb: 0.5,
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography fontWeight={600}>میزان خلاقیت</Typography>

                <Typography variant="body2" color="primary" fontWeight={700}>
                  {settings.creativity}%
                </Typography>
              </Stack>

              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                میزان تنوع و خلاقیت پاسخ‌های تولیدشده توسط AI.
              </Typography>

              <Slider
                value={settings.creativity}
                onChange={(_, value) => handleChange("creativity", value)}
                valueLabelDisplay="auto"
                min={0}
                max={100}
                step={1}
              />
            </Box>

            <Box
              sx={{
                p: 2,
                borderRadius: 2.5,
                bgcolor: "action.hover",
                border: "1px solid",
                borderColor: "divider",
              }}
            >
              <Stack
                direction="row"
                sx={{
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
                spacing={2}
              >
                <Box>
                  <Typography fontWeight={600}>فعال بودن هوش مصنوعی</Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 0.5 }}
                  >
                    فعال یا غیرفعال کردن قابلیت‌های هوشمند سیستم
                  </Typography>
                </Box>

                <Switch
                  checked={settings.enabled}
                  onChange={(event) =>
                    handleChange("enabled", event.target.checked)
                  }
                />
              </Stack>
            </Box>

            <Divider />

            <Button
              variant="contained"
              size="large"
              startIcon={<SaveRounded />}
              disabled={saving}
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
              {saving ? "در حال ذخیره..." : "ذخیره تنظیمات"}
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Snackbar
        open={saved}
        autoHideDuration={3000}
        onClose={() => setSaved(false)}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
      >
        <Alert
          onClose={() => setSaved(false)}
          severity="success"
          variant="filled"
          sx={{ width: "100%" }}
        >
          تنظیمات AI با موفقیت ذخیره شد.
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default AISettings;
