import {
  AutoAwesomeRounded,
  Instagram,
  MessageRounded,
  WorkspacePremiumRounded,
} from "@mui/icons-material";
import { Grid } from "@mui/material";

import StatCard from "../../components/StatCard";

const formatNumber = (value) => {
  return new Intl.NumberFormat("fa-IR").format(value ?? 0);
};

const SubscriptionStats = ({ data, loading, error }) => {
  const plan = data?.subscription?.plan;
  const usage = data?.usage;

  const stats = [
    {
      title: "پلن فعلی",
      value: loading ? "..." : plan?.name || "—",
      icon: WorkspacePremiumRounded,
    },
    {
      title: "مصرف دایرکت",
      value: loading
        ? "..."
        : `${formatNumber(usage?.messages?.used)} / ${formatNumber(
            usage?.messages?.limit,
          )}`,
      icon: MessageRounded,
    },
    {
      title: "مصرف درخواست AI",
      value: loading
        ? "..."
        : `${formatNumber(usage?.ai_requests?.used)} / ${formatNumber(
            usage?.ai_requests?.limit,
          )}`,
      icon: AutoAwesomeRounded,
    },
    {
      title: "پیج‌های متصل",
      value: loading
        ? "..."
        : `${formatNumber(usage?.instagram_accounts?.used)} / ${formatNumber(
            usage?.instagram_accounts?.limit,
          )}`,
      icon: Instagram,
    },
  ];

  return (
    <Grid container spacing={2.5} sx={{ mb: { xs: 3, md: 4 } }}>
      {error
        ? null
        : stats.map((item) => (
            <Grid key={item.title} size={{ xs: 12, sm: 6, lg: 3 }}>
              <StatCard {...item} />
            </Grid>
          ))}
    </Grid>
  );
};

export default SubscriptionStats;
