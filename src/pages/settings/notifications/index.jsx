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

import { Save } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

export default function NotificationSettings() {
  return (
    <Box>
      <PageHeader
        title="تنظیمات اعلان‌ها"
        subtitle="انتخاب اعلان‌هایی که دریافت می‌کنید"
      />

      <Card>
        <CardContent>
          <Stack spacing={1}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              اعلان‌ها
            </Typography>

            <FormControlLabel
              control={<Switch defaultChecked />}
              label="اعلان اجرای اتوماسیون‌ها"
            />

            <FormControlLabel
              control={<Switch defaultChecked />}
              label="اعلان پیام‌های جدید"
            />

            <FormControlLabel
              control={<Switch defaultChecked />}
              label="اعلان کامنت‌های جدید"
            />

            <FormControlLabel
              control={<Switch defaultChecked />}
              label="اعلان وضعیت اشتراک"
            />

            <FormControlLabel control={<Switch />} label="اعلان‌های تبلیغاتی" />

            <Button
              variant="contained"
              startIcon={<Save />}
              sx={{ alignSelf: "flex-start", mt: 2 }}
            >
              ذخیره تنظیمات
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
