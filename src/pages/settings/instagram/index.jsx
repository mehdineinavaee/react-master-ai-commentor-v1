import {
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  Switch,
  Typography,
} from "@mui/material";

import { Instagram, Save } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

export default function InstagramSettings() {
  return (
    <Box>
      <PageHeader
        title="تنظیمات اینستاگرام"
        subtitle="تنظیمات اتصال و عملکرد اینستاگرام"
      />

      <Card>
        <CardContent>
          <Stack spacing={3}>
            <Stack direction="row" spacing={2}>
              <Instagram color="primary" />

              <Box>
                <Typography variant="h6">تنظیمات اتصال</Typography>

                <Typography variant="body2" color="text.secondary">
                  تنظیم رفتار سیستم در ارتباط با حساب‌های اینستاگرام.
                </Typography>
              </Box>
            </Stack>

            <Stack spacing={1}>
              <Typography fontWeight={600}>اعلان قطع اتصال</Typography>

              <Switch defaultChecked />
            </Stack>

            <Stack spacing={1}>
              <Typography fontWeight={600}>
                اجرای خودکار اتوماسیون‌ها
              </Typography>

              <Switch defaultChecked />
            </Stack>

            <Stack spacing={1}>
              <Typography fontWeight={600}>دریافت خودکار پیام‌ها</Typography>

              <Switch defaultChecked />
            </Stack>

            <Button
              variant="contained"
              startIcon={<Save />}
              sx={{ alignSelf: "flex-start" }}
            >
              ذخیره تنظیمات
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
