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

import {
  CheckCircleRounded,
  MarkEmailReadRounded,
  NotificationsNoneRounded,
} from "@mui/icons-material";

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

const Notifications = () => {
  return (
    <Box>
      <PageHeader
        title="اعلان‌ها"
        description="آخرین رویدادها و اطلاعیه‌های حساب"
        icon={NotificationsNoneRounded}
        action={
          <Button
            variant="outlined"
            size="large"
            startIcon={<MarkEmailReadRounded />}
            sx={{
              borderRadius: 2.5,
              px: 2,
              fontWeight: 600,
            }}
          >
            خواندن همه
          </Button>
        }
      />

      <Card
        sx={{
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          boxShadow: "none",
          overflow: "hidden",
        }}
      >
        <CardContent sx={{ p: 0 }}>
          {notifications.map((notification, index) => (
            <Box key={notification.id}>
              <Box
                sx={{
                  px: {
                    xs: 2,
                    sm: 2.5,
                    md: 3,
                  },
                  py: 2.5,
                  bgcolor: notification.unread ? "action.hover" : "transparent",
                  transition: "background-color 0.2s ease",
                  "&:hover": {
                    bgcolor: "action.hover",
                  },
                }}
              >
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{
                    alignItems: "flex-start",
                  }}
                >
                  {/* Notification Icon */}
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      flexShrink: 0,
                      borderRadius: 2,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      bgcolor: notification.unread
                        ? "primary.main"
                        : "action.hover",
                      color: notification.unread
                        ? "primary.contrastText"
                        : "text.secondary",
                    }}
                  >
                    <NotificationsNoneRounded fontSize="small" />
                  </Box>

                  {/* Content */}
                  <Box
                    sx={{
                      flex: 1,
                      minWidth: 0,
                    }}
                  >
                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{
                        alignItems: "center",
                        flexWrap: "wrap",
                      }}
                      useFlexGap
                    >
                      <Typography variant="subtitle1" fontWeight={700}>
                        {notification.title}
                      </Typography>

                      {notification.unread && (
                        <Chip
                          size="small"
                          label="جدید"
                          color="primary"
                          sx={{
                            borderRadius: 1.5,
                            fontWeight: 600,
                          }}
                        />
                      )}
                    </Stack>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        mt: 0.75,
                        lineHeight: 1.8,
                      }}
                    >
                      {notification.description}
                    </Typography>

                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{
                        display: "block",
                        mt: 0.75,
                      }}
                    >
                      {notification.time}
                    </Typography>
                  </Box>

                  {/* Status Icon */}
                  {notification.type === "success" && (
                    <CheckCircleRounded
                      color="success"
                      sx={{
                        flexShrink: 0,
                      }}
                    />
                  )}
                </Stack>
              </Box>

              {index < notifications.length - 1 && <Divider />}
            </Box>
          ))}
        </CardContent>
      </Card>
    </Box>
  );
};

export default Notifications;
