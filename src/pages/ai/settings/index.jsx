import { useEffect, useState } from "react";

import { Alert, Box, Snackbar } from "@mui/material";
import { SettingsRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import AISettingsForm from "./components/AISettingsForm";
import AISettingsPreview from "./components/AISettingsPreview";
import { defaultSettings, STORAGE_KEY } from "./data/aiSettingsData";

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
        <AISettingsForm
          settings={settings}
          saving={saving}
          onChange={handleChange}
          onSave={handleSave}
        />

        <AISettingsPreview settings={settings} />
      </Box>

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
