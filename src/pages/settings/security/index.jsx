import { useEffect, useState } from "react";

import { Box, Button, Stack } from "@mui/material";
import { SaveRounded, SecurityRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

import TwoFactorCard from "./components/TwoFactorCard";
import ActiveSessionsCard from "./components/ActiveSessionsCard";
import LogoutConfirmationDialog from "./components/LogoutConfirmationDialog";
import SecuritySnackbar from "./components/SecuritySnackbar";

import { STORAGE_KEY, defaultSettings } from "./data/securityData";

export default function SecuritySettings() {
  const [settings, setSettings] = useState(defaultSettings);
  const [logoutOpen, setLogoutOpen] = useState(false);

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

  const handleTwoFactorChange = (event) => {
    setSettings((prev) => ({
      ...prev,
      twoFactor: event.target.checked,
    }));
  };

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));

      setSnackbar({
        open: true,
        message: "تنظیمات امنیتی با موفقیت ذخیره شد.",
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

  const handleLogoutOtherDevices = () => {
    setLogoutOpen(false);

    setSnackbar({
      open: true,
      message: "درخواست خروج از سایر دستگاه‌ها ثبت شد.",
      severity: "success",
    });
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
        title="تنظیمات امنیتی"
        description="مدیریت امنیت حساب کاربری"
        icon={SecurityRounded}
      />

      <Stack spacing={3}>
        <TwoFactorCard
          enabled={settings.twoFactor}
          onChange={handleTwoFactorChange}
        />

        <ActiveSessionsCard onLogout={() => setLogoutOpen(true)} />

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

      <LogoutConfirmationDialog
        open={logoutOpen}
        onClose={() => setLogoutOpen(false)}
        onConfirm={handleLogoutOtherDevices}
      />

      <SecuritySnackbar snackbar={snackbar} onClose={handleCloseSnackbar} />
    </Box>
  );
}
