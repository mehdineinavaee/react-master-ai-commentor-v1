import { useEffect, useState } from "react";
import { Alert, Box, Snackbar } from "@mui/material";
import { LinkRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import SmartLinkForm from "./components/SmartLinkForm";
import SmartLinkPreview from "./components/SmartLinkPreview";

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

  return (
    <Box>
      <PageHeader
        title="Smart Link"
        description="ساخت لینک هوشمند برای هدایت کاربران"
        icon={LinkRounded}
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
        <SmartLinkForm
          settings={settings}
          saving={saving}
          onChange={handleChange}
          onSave={handleSave}
        />

        <SmartLinkPreview settings={settings} />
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
          لینک با موفقیت ذخیره شد.
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default SmartLinks;
