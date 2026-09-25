import { useEffect, useState } from "react";

import { Box } from "@mui/material";
import { Instagram } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

import InstagramSettingsCard from "./components/InstagramSettingsCard";
import InstagramPreview from "./components/InstagramPreview";
import InstagramSettingsSnackbar from "./components/InstagramSettingsSnackbar";

import {
  DEFAULT_INSTAGRAM_SETTINGS,
  FEATURE_ITEMS,
  SETTING_ITEMS,
  STORAGE_KEY,
} from "./data/instagramSettingsData";

export default function InstagramSettings() {
  const [settings, setSettings] = useState(DEFAULT_INSTAGRAM_SETTINGS);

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
          ...DEFAULT_INSTAGRAM_SETTINGS,
          ...JSON.parse(savedSettings),
        });
      }
    } catch {
      setSettings(DEFAULT_INSTAGRAM_SETTINGS);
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

  const activeFeatures = FEATURE_ITEMS.filter(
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
        <InstagramSettingsCard
          settings={settings}
          settingItems={SETTING_ITEMS}
          onChange={handleChange}
          onSave={handleSave}
        />

        <InstagramPreview
          settings={settings}
          featureItems={FEATURE_ITEMS}
          activeFeatures={activeFeatures}
        />
      </Box>

      <InstagramSettingsSnackbar
        snackbar={snackbar}
        onClose={handleCloseSnackbar}
      />
    </Box>
  );
}
