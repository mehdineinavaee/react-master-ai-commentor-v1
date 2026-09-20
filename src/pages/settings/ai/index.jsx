import {
  Box,
  Button,
  Card,
  CardContent,
  MenuItem,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";

import { AutoAwesome, Save } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

export default function AISettings() {
  return (
    <Box>
      <PageHeader
        title="تنظیمات هوش مصنوعی"
        subtitle="مدیریت مدل و رفتار هوش مصنوعی"
      />

      <Card>
        <CardContent>
          <Stack spacing={3}>
            <Stack direction="row" spacing={2}>
              <AutoAwesome color="primary" />

              <Box>
                <Typography variant="h6">تنظیمات AI</Typography>

                <Typography variant="body2" color="text.secondary">
                  تنظیم مدل مورد استفاده برای پاسخ‌گویی هوشمند.
                </Typography>
              </Box>
            </Stack>

            <TextField
              select
              label="مدل هوش مصنوعی"
              defaultValue="default"
              fullWidth
            >
              <MenuItem value="default">مدل پیش‌فرض</MenuItem>
              <MenuItem value="advanced">مدل پیشرفته</MenuItem>
            </TextField>

            <TextField
              label="حداکثر طول پاسخ"
              type="number"
              defaultValue={500}
              fullWidth
            />

            <Switch defaultChecked />

            <Typography variant="body2" color="text.secondary">
              فعال‌سازی پاسخ‌گویی هوشمند
            </Typography>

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
