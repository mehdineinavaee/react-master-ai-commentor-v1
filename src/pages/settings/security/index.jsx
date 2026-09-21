import { useEffect, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  Snackbar,
  Stack,
  Switch,
  Typography,
} from "@mui/material";

import {
  DevicesRounded,
  LockOutlined,
  LogoutRounded,
  SaveRounded,
  SecurityRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const STORAGE_KEY = "security-settings";

const defaultSettings = {
  twoFactor: true,
};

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
        {/* Two Factor Authentication */}
        <Card
          sx={{
            borderRadius: 3,
            border: "1px solid",
            borderColor: "divider",
            boxShadow: "none",
            overflow: "hidden",
          }}
        >
          <CardContent sx={{ p: { xs: 2.5, sm: 3, md: 4 } }}>
            <Stack spacing={3}>
              <Stack
                direction="row"
                spacing={2}
                sx={{ alignItems: "flex-start" }}
              >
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
                  <LockOutlined />
                </Box>

                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="h6" fontWeight={700}>
                    احراز هویت دو مرحله‌ای
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      mt: 0.5,
                      lineHeight: 1.8,
                    }}
                  >
                    برای ورود به حساب یک مرحله امنیتی اضافه کنید.
                  </Typography>
                </Box>
              </Stack>

              <Divider />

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
                <Box>
                  <Typography variant="body1" fontWeight={600}>
                    فعال‌سازی احراز هویت دو مرحله‌ای
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 0.5 }}
                  >
                    امنیت بیشتری برای ورود به حساب شما فراهم می‌کند.
                  </Typography>
                </Box>

                <Switch
                  checked={settings.twoFactor}
                  onChange={handleTwoFactorChange}
                  color="primary"
                />
              </Box>
            </Stack>
          </CardContent>
        </Card>

        {/* Active Sessions */}
        <Card
          sx={{
            borderRadius: 3,
            border: "1px solid",
            borderColor: "divider",
            boxShadow: "none",
            overflow: "hidden",
          }}
        >
          <CardContent sx={{ p: { xs: 2.5, sm: 3, md: 4 } }}>
            <Stack spacing={2.5}>
              <Stack
                direction="row"
                spacing={2}
                sx={{ alignItems: "flex-start" }}
              >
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
                  <DevicesRounded />
                </Box>

                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="h6" fontWeight={700}>
                    نشست‌های فعال
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      mt: 0.5,
                      lineHeight: 1.8,
                    }}
                  >
                    مدیریت دستگاه‌هایی که در حال حاضر به حساب شما وارد هستند.
                  </Typography>
                </Box>
              </Stack>

              <Divider />

              <Button
                variant="outlined"
                size="large"
                color="error"
                startIcon={<LogoutRounded />}
                onClick={() => setLogoutOpen(true)}
                sx={{
                  alignSelf: "flex-start",
                  borderRadius: 2.5,
                  px: 2.5,
                  fontWeight: 600,
                }}
              >
                خروج از سایر دستگاه‌ها
              </Button>
            </Stack>
          </CardContent>
        </Card>

        {/* Save */}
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

      {/* Logout Confirmation */}
      <Dialog
        open={logoutOpen}
        onClose={() => setLogoutOpen(false)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle fontWeight={700}>خروج از سایر دستگاه‌ها</DialogTitle>

        <DialogContent>
          <DialogContentText sx={{ lineHeight: 1.9 }}>
            آیا مطمئن هستید؟ تمام نشست‌های فعال به‌جز نشست فعلی از حساب خارج
            خواهند شد.
          </DialogContentText>
        </DialogContent>

        <DialogActions
          sx={{
            px: 3,
            pb: 2.5,
            gap: 1,
          }}
        >
          <Button
            variant="outlined"
            onClick={() => setLogoutOpen(false)}
            sx={{
              borderRadius: 2,
              fontWeight: 600,
            }}
          >
            انصراف
          </Button>

          <Button
            color="error"
            variant="contained"
            startIcon={<LogoutRounded />}
            onClick={handleLogoutOtherDevices}
            sx={{
              borderRadius: 2,
              fontWeight: 600,
              boxShadow: "none",
              "&:hover": {
                boxShadow: "none",
              },
            }}
          >
            خروج از دستگاه‌ها
          </Button>
        </DialogActions>
      </Dialog>

      {/* Feedback */}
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
