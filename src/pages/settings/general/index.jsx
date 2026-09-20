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

import { Save } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

export default function GeneralSettings() {
  return (
    <Box>
      <PageHeader title="تنظیمات عمومی" subtitle="تنظیمات عمومی سامانه" />

      <Card>
        <CardContent>
          <Stack spacing={3}>
            <Typography variant="h6">تنظیمات اصلی</Typography>

            <TextField
              label="نام سامانه"
              defaultValue="Instagram Automation"
              fullWidth
            />

            <TextField select label="زبان پیش‌فرض" defaultValue="fa" fullWidth>
              <MenuItem value="fa">فارسی</MenuItem>
              <MenuItem value="en">English</MenuItem>
            </TextField>

            <TextField
              select
              label="منطقه زمانی"
              defaultValue="Asia/Tehran"
              fullWidth
            >
              <MenuItem value="Asia/Tehran">تهران</MenuItem>
              <MenuItem value="Asia/Baku">باکو</MenuItem>
              <MenuItem value="UTC">UTC</MenuItem>
            </TextField>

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
