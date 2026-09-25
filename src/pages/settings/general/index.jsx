import { useEffect, useState } from "react";

import { Alert, Box, Snackbar } from "@mui/material";
import { SettingsRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import GeneralSettingsForm from "./components/GeneralSettingsForm";
import GeneralSettingsSummary from "./components/GeneralSettingsSummary";
import { defaultSettings, STORAGE_KEY } from "./data/generalSettingsData";

const GeneralSettings = () => {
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
    if (reason === "clickaway") return;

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
        <GeneralSettingsForm
          settings={settings}
          onChange={handleChange}
          onSave={handleSave}
        />

        <GeneralSettingsSummary settings={settings} />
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
};

export default GeneralSettings;
