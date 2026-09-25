import { useEffect, useState } from "react";

import { Alert, Box, Button, Snackbar, Stack, TextField } from "@mui/material";

import { AutoAwesomeRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

import AISettingsCard from "./components/AISettingsCard";
import AIModelField from "./components/AIModelField";
import AIEnabledField from "./components/AIEnabledField";
import AIPreview from "./components/AIPreview";

import {
  STORAGE_KEY,
  defaultSettings,
  getResponseText,
  modelOptions,
} from "./data/aiData";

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
        const parsedSettings = JSON.parse(savedSettings);

        const validModel = modelOptions.some(
          (model) => model.value === parsedSettings.model,
        );

        setSettings({
          ...defaultSettings,
          ...parsedSettings,
          model: validModel ? parsedSettings.model : defaultSettings.model,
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

  const responseText = getResponseText(settings);

  return (
    <Box>
      <PageHeader
        title="تنظیمات هوش مصنوعی"
        description="مدیریت مدل و رفتار هوش مصنوعی"
        icon={AutoAwesomeRounded}
      />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(0, 850px) 340px",
          },
          gap: {
            xs: 3,
            lg: 5,
          },
          alignItems: "start",
        }}
      >
        <AISettingsCard onSave={handleSave}>
          <AIModelField value={settings.model} onChange={handleChange} />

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

          <AIEnabledField
            enabled={settings.enabled}
            onChange={handleEnabledChange}
          />
        </AISettingsCard>

        <AIPreview settings={settings} responseText={responseText} />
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
