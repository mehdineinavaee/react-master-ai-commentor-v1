import { useCallback, useEffect, useState } from "react";
import { Alert, Snackbar } from "@mui/material";

import useServices from "../../../utils/useServices";

import AISettingsForm from "./components/AISettingsForm";
import AISettingsPreview from "./components/AISettingsPreview";

import { defaultSettings } from "./data/aiSettingsData";

const AISettings = () => {
  const { getMethod, putMethod } = useServices();

  const [settings, setSettings] = useState(defaultSettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  // ==================================================
  // GET SETTINGS
  // ==================================================

  const loadSettings = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getMethod("/ai/settings");

      const data = response?.data;

      if (response?.status >= 200 && response?.status <= 206) {
        setSettings({
          model: data?.model ?? defaultSettings.model,
          creativity: data?.creativity ?? defaultSettings.creativity,
          enabled: data?.enabled ?? defaultSettings.enabled,
        });

        return;
      }

      setError("دریافت تنظیمات هوش مصنوعی انجام نشد.");
    } catch (err) {
      console.error("Error loading AI settings:", err);

      setError(
        err?.response?.data?.message ||
          "دریافت تنظیمات هوش مصنوعی با خطا مواجه شد.",
      );
    } finally {
      setLoading(false);
    }
  }, [getMethod]);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  // ==================================================
  // UPDATE LOCAL SETTINGS
  // ==================================================

  const updateSettings = useCallback((changes) => {
    setSettings((prev) => ({
      ...prev,
      ...changes,
    }));
  }, []);

  // ==================================================
  // SAVE SETTINGS
  // ==================================================

  const handleSave = useCallback(async () => {
    try {
      setSaving(true);
      setError("");

      const response = await putMethod("/ai/settings", {
        model: settings.model,
        creativity: settings.creativity,
        enabled: settings.enabled,
      });

      const data = response?.data;

      if (response?.status >= 200 && response?.status <= 206) {
        const savedSettings = data?.data ?? data;

        setSettings({
          model: savedSettings?.model ?? settings.model,
          creativity: savedSettings?.creativity ?? settings.creativity,
          enabled: savedSettings?.enabled ?? settings.enabled,
        });

        setSnackbar({
          open: true,
          message: data?.message || "تنظیمات هوش مصنوعی با موفقیت ذخیره شد.",
          severity: "success",
        });

        return true;
      }

      setError("ذخیره تنظیمات انجام نشد.");

      return false;
    } catch (err) {
      console.error("Error saving AI settings:", err);

      const message =
        err?.response?.data?.message ||
        "ذخیره تنظیمات هوش مصنوعی با خطا مواجه شد.";

      setError(message);

      setSnackbar({
        open: true,
        message,
        severity: "error",
      });

      return false;
    } finally {
      setSaving(false);
    }
  }, [putMethod, settings]);

  // ==================================================
  // SNACKBAR
  // ==================================================

  const handleCloseSnackbar = useCallback(() => {
    setSnackbar((prev) => ({
      ...prev,
      open: false,
    }));
  }, []);

  // ==================================================
  // RENDER
  // ==================================================

  return (
    <>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <AISettingsForm
        settings={settings}
        loading={loading}
        saving={saving}
        onChange={updateSettings}
        onSave={handleSave}
      />

      <AISettingsPreview settings={settings} loading={loading} />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        message={snackbar.message}
      />
    </>
  );
};

export default AISettings;
