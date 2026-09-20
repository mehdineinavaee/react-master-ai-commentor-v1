import {
  Box,
  Button,
  Card,
  CardContent,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import LockOutlined from "@mui/icons-material/LockOutlined";
import Save from "@mui/icons-material/Save";
import Delete from "@mui/icons-material/Delete";

import PageHeader from "../../components/PageHeader";

export default function Account() {
  return (
    <Box>
      <PageHeader
        title="حساب کاربری"
        subtitle="مدیریت اطلاعات و تنظیمات حساب"
      />

      <Stack spacing={3}>
        <Card>
          <CardContent>
            <Stack spacing={3}>
              <Typography variant="h6">اطلاعات حساب</Typography>

              <TextField label="نام کاربری" defaultValue="admin" fullWidth />

              <TextField
                label="ایمیل"
                defaultValue="admin@example.com"
                fullWidth
              />

              <TextField
                label="شماره موبایل"
                defaultValue="09120000000"
                fullWidth
              />

              <TextField select label="زبان" defaultValue="fa" fullWidth>
                <MenuItem value="fa">فارسی</MenuItem>
                <MenuItem value="en">English</MenuItem>
              </TextField>

              <Button
                variant="contained"
                startIcon={<Save />}
                sx={{ alignSelf: "flex-start" }}
              >
                ذخیره تغییرات
              </Button>
            </Stack>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Stack spacing={2}>
              <Typography variant="h6">امنیت حساب</Typography>

              <Typography variant="body2" color="text.secondary">
                برای تغییر رمز عبور یا تنظیمات امنیتی حساب اقدام کنید.
              </Typography>

              <Button
                variant="outlined"
                startIcon={<LockOutlined />}
                sx={{ alignSelf: "flex-start" }}
                href="/user/reset/password"
              >
                تغییر رمز عبور
              </Button>
            </Stack>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Stack spacing={2}>
              <Typography variant="h6" color="error.main">
                حذف حساب
              </Typography>

              <Typography variant="body2" color="text.secondary">
                حذف حساب یک عملیات دائمی است و اطلاعات حساب قابل بازیابی نخواهد
                بود.
              </Typography>

              <Button
                color="error"
                variant="outlined"
                startIcon={<Delete color="error" />}
                sx={{ alignSelf: "flex-start" }}
              >
                حذف حساب
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    </Box>
  );
}
