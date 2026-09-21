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

import {
  LinkRounded,
  SaveRounded,
  VisibilityRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const STORAGE_KEY = "smart-link";

const defaultSettings = {
  title: "",
  url: "",
  type: "smart",
  active: true,
};

const SmartLinks = () => {
  const [settings, setSettings] = useState(defaultSettings);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [preview, setPreview] = useState(false);

  useEffect(() => {
    try {
      const storedSettings = localStorage.getItem(STORAGE_KEY);

      if (storedSettings) {
        setSettings({
          ...defaultSettings,
          ...JSON.parse(storedSettings),
        });
      }
    } catch (error) {
      console.error("خطا در خواندن تنظیمات Smart Link:", error);
    }
  }, []);

  const handleChange = (key, value) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));

    setSaved(false);
    setPreview(false);
  };

  const handleSave = () => {
    if (!settings.title.trim() || !settings.url.trim()) {
      return;
    }

    setSaving(true);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
      setSaved(true);
    } catch (error) {
      console.error("خطا در ذخیره Smart Link:", error);
    } finally {
      setSaving(false);
    }
  };

  const handlePreview = () => {
    if (!settings.url.trim()) {
      return;
    }

    setPreview(true);
  };

  return (
    <Box>
      <PageHeader
        title="Smart Link"
        description="ساخت لینک هوشمند برای هدایت کاربران"
        icon={LinkRounded}
      />

      <Card
        sx={{
          maxWidth: 950,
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
                اطلاعات لینک
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.5 }}
              >
                اطلاعات و مقصد لینک هوشمند را مشخص کنید.
              </Typography>
            </Box>

            <Divider />

            <TextField
              fullWidth
              label="عنوان لینک"
              value={settings.title}
              onChange={(event) => handleChange("title", event.target.value)}
              placeholder="لینک خرید محصول"
            />

            <TextField
              fullWidth
              label="آدرس مقصد"
              value={settings.url}
              onChange={(event) => handleChange("url", event.target.value)}
              placeholder="https://example.com"
              slotProps={{
                htmlInput: {
                  dir: "ltr",
                },
              }}
            />

            <FormControl fullWidth>
              <InputLabel id="smart-link-type-label">نوع لینک</InputLabel>

              <Select
                labelId="smart-link-type-label"
                value={settings.type}
                label="نوع لینک"
                onChange={(event) => handleChange("type", event.target.value)}
              >
                <MenuItem value="smart">Smart Link</MenuItem>
                <MenuItem value="instagram">Instagram</MenuItem>
                <MenuItem value="website">Website</MenuItem>
              </Select>
            </FormControl>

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
                spacing={2}
                sx={{
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Box>
                  <Typography fontWeight={600}>وضعیت لینک</Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 0.5 }}
                  >
                    لینک برای کاربران فعال باشد
                  </Typography>
                </Box>

                <Switch
                  checked={settings.active}
                  onChange={(event) =>
                    handleChange("active", event.target.checked)
                  }
                />
              </Stack>
            </Box>

            <Divider />

            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
              <Button
                variant="contained"
                size="large"
                startIcon={<SaveRounded />}
                disabled={
                  saving || !settings.title.trim() || !settings.url.trim()
                }
                onClick={handleSave}
                sx={{
                  borderRadius: 2.5,
                  px: 2.5,
                  fontWeight: 600,
                  boxShadow: "none",
                  "&:hover": {
                    boxShadow: "none",
                  },
                }}
              >
                {saving ? "در حال ذخیره..." : "ذخیره لینک"}
              </Button>

              <Button
                variant="outlined"
                size="large"
                startIcon={<VisibilityRounded />}
                disabled={!settings.url.trim()}
                onClick={handlePreview}
                sx={{
                  borderRadius: 2.5,
                  px: 2.5,
                  fontWeight: 600,
                }}
              >
                پیش‌نمایش
              </Button>
            </Stack>

            {preview && (
              <Box
                sx={{
                  p: 2.5,
                  borderRadius: 2.5,
                  bgcolor: "action.hover",
                  border: "1px solid",
                  borderColor: "divider",
                }}
              >
                <Typography variant="subtitle2" fontWeight={700}>
                  پیش‌نمایش لینک
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    mt: 1,
                    fontWeight: 600,
                  }}
                >
                  {settings.title || "بدون عنوان"}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    mt: 0.5,
                    direction: "ltr",
                    textAlign: "left",
                    wordBreak: "break-all",
                  }}
                >
                  {settings.url}
                </Typography>
              </Box>
            )}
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
          لینک با موفقیت ذخیره شد.
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default SmartLinks;
