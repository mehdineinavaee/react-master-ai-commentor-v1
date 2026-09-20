import {
  Box,
  Button,
  Card,
  CardContent,
  FormControlLabel,
  Stack,
  Switch,
  Typography,
} from "@mui/material";

import { LockOutlined, Save } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

export default function SecuritySettings() {
  return (
    <Box>
      <PageHeader title="تنظیمات امنیتی" subtitle="مدیریت امنیت حساب کاربری" />

      <Stack spacing={3}>
        <Card>
          <CardContent>
            <Stack spacing={2}>
              <Stack direction="row" spacing={2}>
                <LockOutlined color="primary" />

                <Box>
                  <Typography variant="h6">احراز هویت دو مرحله‌ای</Typography>

                  <Typography variant="body2" color="text.secondary">
                    برای ورود به حساب یک مرحله امنیتی اضافه کنید.
                  </Typography>
                </Box>
              </Stack>

              <FormControlLabel
                control={<Switch defaultChecked />}
                label="فعال‌سازی احراز هویت دو مرحله‌ای"
              />
            </Stack>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Stack spacing={2}>
              <Typography variant="h6">نشست‌های فعال</Typography>

              <Typography variant="body2" color="text.secondary">
                مدیریت دستگاه‌هایی که در حال حاضر به حساب شما وارد هستند.
              </Typography>

              <Button variant="outlined" sx={{ alignSelf: "flex-start" }}>
                خروج از سایر دستگاه‌ها
              </Button>
            </Stack>
          </CardContent>
        </Card>

        <Button
          variant="contained"
          startIcon={<Save />}
          sx={{ alignSelf: "flex-start" }}
        >
          ذخیره تنظیمات
        </Button>
      </Stack>
    </Box>
  );
}
