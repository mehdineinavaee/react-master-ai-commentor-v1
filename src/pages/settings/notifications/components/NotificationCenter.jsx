import {
  AutoAwesomeRounded,
  CheckCircleRounded,
  NotificationsActiveRounded,
  NotificationsNoneRounded,
} from "@mui/icons-material";

import {
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

import NotificationPreviewItem from "./NotificationPreviewItem";
import { previewNotifications } from "../data/notificationData";

export default function NotificationCenter({ settings }) {
  const activeCount = Object.values(settings).filter(Boolean).length;

  const visibleNotifications = previewNotifications.filter(
    (item) => settings[item.key],
  );

  return (
    <Box
      sx={{
        position: {
          xs: "relative",
          lg: "sticky",
        },
        top: {
          lg: 24,
        },
        order: {
          xs: -1,
          lg: 0,
        },
      }}
    >
      <Card
        sx={{
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          boxShadow: "none",
          overflow: "hidden",
        }}
      >
        <CardContent sx={{ p: 2.5 }}>
          <Stack spacing={2}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.25,
              }}
            >
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  flexShrink: 0,
                  borderRadius: 2,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                }}
              >
                <NotificationsActiveRounded fontSize="small" />
              </Box>

              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography
                  sx={{
                    fontSize: 14,
                    fontWeight: 700,
                  }}
                >
                  مرکز اعلان‌ها
                </Typography>

                <Typography
                  sx={{
                    mt: 0.25,
                    fontSize: 10,
                    color: "text.secondary",
                  }}
                >
                  پیش‌نمایش اعلان‌های فعال
                </Typography>
              </Box>

              <Chip
                label={`${activeCount} فعال`}
                size="small"
                sx={{
                  height: 23,
                  borderRadius: 1.5,
                  fontSize: 8,
                  fontWeight: 600,
                  "& .MuiChip-label": {
                    px: 0.8,
                  },
                }}
              />
            </Box>

            <Divider />

            {visibleNotifications.length > 0 ? (
              <Stack spacing={1}>
                {visibleNotifications.map(({ key, ...notification }) => (
                  <NotificationPreviewItem key={key} {...notification} />
                ))}
              </Stack>
            ) : (
              <EmptyNotifications />
            )}

            <Divider />

            <NotificationStatus activeCount={activeCount} />

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.75,
              }}
            >
              <AutoAwesomeRounded
                sx={{
                  fontSize: 14,
                  color: "text.secondary",
                }}
              />

              <Typography
                sx={{
                  fontSize: 8,
                  color: "text.secondary",
                }}
              >
                این بخش با تغییر گزینه‌ها به‌صورت زنده به‌روزرسانی می‌شود.
              </Typography>
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}

function EmptyNotifications() {
  return (
    <Box
      sx={{
        py: 4,
        textAlign: "center",
      }}
    >
      <NotificationsNoneRounded
        sx={{
          fontSize: 38,
          color: "text.disabled",
          mb: 1,
        }}
      />

      <Typography
        sx={{
          fontSize: 10,
          fontWeight: 600,
        }}
      >
        هیچ اعلانی فعال نیست
      </Typography>

      <Typography
        sx={{
          mt: 0.5,
          fontSize: 8,
          color: "text.secondary",
        }}
      >
        برای نمایش اعلان‌ها حداقل یک مورد را فعال کنید.
      </Typography>
    </Box>
  );
}

function NotificationStatus({ activeCount }) {
  const active = activeCount > 0;

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 0.75,
      }}
    >
      {active ? (
        <CheckCircleRounded
          sx={{
            fontSize: 15,
            color: "success.main",
          }}
        />
      ) : (
        <NotificationsNoneRounded
          sx={{
            fontSize: 15,
            color: "text.disabled",
          }}
        />
      )}

      <Typography
        sx={{
          fontSize: 8,
          color: active ? "success.main" : "text.disabled",
        }}
      >
        {active
          ? `${activeCount} نوع اعلان فعال است`
          : "تمام اعلان‌ها غیرفعال هستند"}
      </Typography>
    </Box>
  );
}
