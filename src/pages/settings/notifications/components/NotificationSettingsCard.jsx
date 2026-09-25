import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import { SaveRounded } from "@mui/icons-material";

import NotificationItem from "./NotificationItem";
import { notificationItems } from "../data/notificationData";

export default function NotificationSettingsCard({
  settings,
  onChange,
  onSave,
}) {
  return (
    <Card
      sx={{
        width: "100%",
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "none",
        overflow: "hidden",
      }}
    >
      <CardContent sx={{ p: { xs: 2.5, sm: 3, md: 4 } }}>
        <Stack spacing={3}>
          <Box>
            <Typography variant="h6" fontWeight={700}>
              اعلان‌ها
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              مشخص کنید برای چه رویدادهایی اعلان دریافت کنید.
            </Typography>
          </Box>

          <Divider />

          <Stack spacing={1}>
            {notificationItems.map((item) => (
              <NotificationItem
                key={item.key}
                title={item.title}
                description={item.description}
                checked={settings[item.key]}
                onChange={onChange(item.key)}
              />
            ))}
          </Stack>

          <Divider />

          <Button
            variant="contained"
            size="large"
            startIcon={<SaveRounded />}
            onClick={onSave}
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
      </CardContent>
    </Card>
  );
}
