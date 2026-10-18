import {
  Box,
  Chip,
  LinearProgress,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import {
  Instagram,
  MessageRounded,
  AutoAwesomeRounded,
} from "@mui/icons-material";

import UsageBox from "./UsageBox";

const formatNumber = (value) => {
  return new Intl.NumberFormat("fa-IR").format(value ?? 0);
};

const calculatePercentage = (used, limit) => {
  if (!limit || limit <= 0) return 0;

  return Math.min(100, Math.round((used / limit) * 100));
};

const formatDate = (date) => {
  if (!date) return "—";

  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(date));
};

const CurrentPlan = ({ data, loading, error }) => {
  if (error) {
    return (
      <Paper
        elevation={0}
        sx={{
          p: 3,
          mb: 3,
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 3,
        }}
      >
        <Typography color="error.main">{error}</Typography>
      </Paper>
    );
  }

  const plan = data?.subscription?.plan;
  const subscription = data?.subscription;
  const usage = data?.usage;

  const messages = usage?.messages;
  const aiRequests = usage?.ai_requests;
  const instagramAccounts = usage?.instagram_accounts;

  const messagePercentage = calculatePercentage(
    messages?.used,
    messages?.limit,
  );

  const remainingDays = subscription?.ends_at
    ? Math.max(
        0,
        Math.ceil(
          (new Date(subscription.ends_at).getTime() - Date.now()) /
            (1000 * 60 * 60 * 24),
        ),
      )
    : null;

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, md: 3 },
        mb: 3,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
      }}
    >
      <Stack spacing={3}>
        {/* Header */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{
            alignItems: { xs: "flex-start", sm: "center" },
            justifyContent: "space-between",
          }}
        >
          <Box>
            <Typography fontWeight={800} variant="h6">
              پلن فعلی شما
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {loading
                ? "در حال دریافت اطلاعات..."
                : subscription?.ends_at
                  ? `اشتراک شما تا ${formatDate(
                      subscription.ends_at,
                    )} فعال است.`
                  : "اطلاعات تاریخ انقضا موجود نیست."}
            </Typography>
          </Box>

          {!loading && plan?.name && (
            <Chip label={plan.name} color="primary" sx={{ fontWeight: 700 }} />
          )}
        </Stack>

        {/* Message usage */}
        <Box>
          <Stack
            direction="row"
            sx={{
              alignItems: "center",
              justifyContent: "space-between",
              mb: 1,
            }}
          >
            <Typography fontWeight={700}>مصرف دایرکت</Typography>

            <Typography variant="body2" color="text.secondary">
              {loading
                ? "..."
                : `${formatNumber(messages?.used)} / ${formatNumber(
                    messages?.limit,
                  )}`}
            </Typography>
          </Stack>

          <LinearProgress
            variant="determinate"
            value={loading ? 0 : messagePercentage}
            sx={{
              height: 8,
              borderRadius: 4,
            }}
          />

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: "block", mt: 1 }}
          >
            {loading
              ? "..."
              : `${formatNumber(messages?.remaining)} پیام باقی مانده`}
          </Typography>
        </Box>

        {/* Usage boxes */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{ width: "100%" }}
        >
          <Box sx={{ flex: 1 }}>
            <UsageBox
              icon={<MessageRounded />}
              title="دایرکت"
              value={
                loading
                  ? "..."
                  : `${formatNumber(messages?.used)} / ${formatNumber(
                      messages?.limit,
                    )}`
              }
            />
          </Box>

          <Box sx={{ flex: 1 }}>
            <UsageBox
              icon={<AutoAwesomeRounded />}
              title="درخواست AI"
              value={
                loading
                  ? "..."
                  : `${formatNumber(aiRequests?.used)} / ${formatNumber(
                      aiRequests?.limit,
                    )}`
              }
            />
          </Box>

          <Box sx={{ flex: 1 }}>
            <UsageBox
              icon={<Instagram />}
              title="پیج"
              value={
                loading
                  ? "..."
                  : `${formatNumber(
                      instagramAccounts?.used,
                    )} / ${formatNumber(instagramAccounts?.limit)}`
              }
            />
          </Box>
        </Stack>

        {/* Footer */}
        {!loading && (
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1}
            sx={{
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", sm: "center" },
            }}
          >
            <Typography variant="body2" color="text.secondary">
              دوره صورتحساب:{" "}
              {plan?.billing_period === "monthly"
                ? "ماهانه"
                : plan?.billing_period || "—"}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              {remainingDays !== null
                ? `${formatNumber(remainingDays)} روز باقی مانده`
                : "—"}
            </Typography>
          </Stack>
        )}
      </Stack>
    </Paper>
  );
};

export default CurrentPlan;
