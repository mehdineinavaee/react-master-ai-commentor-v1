import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

import NotificationsNone from "@mui/icons-material/NotificationsNone";
import MarkEmailRead from "@mui/icons-material/MarkEmailRead";
import CheckCircle from "@mui/icons-material/CheckCircle";

import PageHeader from "../../components/PageHeader";

const notifications = [
  {
    id: 1,
    title: "اتوماسیون با موفقیت اجرا شد",
    description: "اتوماسیون پاسخ خودکار به کامنت‌ها با موفقیت اجرا شد.",
    time: "۵ دقیقه پیش",
    unread: true,
    type: "success",
  },
  {
    id: 2,
    title: "اشتراک شما در حال اتمام است",
    description: "۳ روز تا پایان اشتراک فعلی شما باقی مانده است.",
    time: "۲ ساعت پیش",
    unread: true,
    type: "warning",
  },
  {
    id: 3,
    title: "حساب اینستاگرام متصل شد",
    description: "حساب Instagram با موفقیت به سیستم متصل شد.",
    time: "دیروز",
    unread: false,
    type: "info",
  },
];

export default function Notifications() {
  return (
    <Box>
      <PageHeader
        title="اعلان‌ها"
        subtitle="آخرین رویدادها و اطلاعیه‌های حساب"
        action={
          <Button variant="outlined" startIcon={<MarkEmailRead />}>
            خواندن همه
          </Button>
        }
      />

      <Card>
        <CardContent>
          <Stack>
            {notifications.map((notification, index) => (
              <Box key={notification.id}>
                {index > 0 && <Divider />}

                <Stack
                  direction="row"
                  spacing={2}
                  sx={{
                    alignItems: "flex-start",
                    py: 2,
                    px: 1,
                    bgcolor: notification.unread
                      ? "action.hover"
                      : "transparent",
                    borderRadius: 2,
                  }}
                >
                  <NotificationsNone color="primary" />

                  <Box sx={{ flex: 1 }}>
                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{ alignItems: "center" }}
                    >
                      <Typography fontWeight={600}>
                        {notification.title}
                      </Typography>

                      {notification.unread && (
                        <Chip size="small" label="جدید" color="primary" />
                      )}
                    </Stack>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 0.5 }}
                    >
                      {notification.description}
                    </Typography>

                    <Typography variant="caption" color="text.secondary">
                      {notification.time}
                    </Typography>
                  </Box>

                  {notification.type === "success" && (
                    <CheckCircle color="success" />
                  )}
                </Stack>
              </Box>
            ))}
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
