import { useEffect, useState } from "react";
import { Box, CircularProgress, Typography } from "@mui/material";

import PlanCard from "./PlanCard";
import useServices from "../../../utils/useServices";

const planFeatures = {
  free: [
    "۱۰۰ دایرکت در ماه",
    "پاسخ خودکار به کامنت",
    "کلمات کلیدی",
    "۱ پیج اینستاگرام",
  ],

  pro: [
    "۵,۰۰۰ دایرکت در ماه",
    "پاسخ هوشمند با AI",
    "پاسخ به کامنت‌ها",
    "Follow-up خودکار",
    "۵ پیج اینستاگرام",
    "سناریوهای فروش",
    "گزارش کمپین",
    "پشتیبانی اولویت‌دار",
  ],

  business: [
    "۵۰,۰۰۰ دایرکت در ماه",
    "AI پیشرفته",
    "سناریوی فروش هوشمند",
    "Follow-up چندمرحله‌ای",
    "۲۰ پیج اینستاگرام",
    "تقسیم‌بندی مشتریان",
    "Analytics پیشرفته",
    "API",
    "پشتیبانی اختصاصی",
  ],
};

const formatNumber = (value) => {
  if (value === null || value === undefined) {
    return "اختصاصی";
  }

  return new Intl.NumberFormat("fa-IR").format(value);
};

const normalizePlan = (plan) => {
  const limits = plan?.limits || {};

  return {
    id: plan.slug,
    name: plan.name,
    description: plan.description,
    price: Number(plan.price || 0),
    messages: formatNumber(limits.messages_per_month),
    pages: formatNumber(limits.instagram_accounts),
    popular: plan.slug === "pro",
    features: planFeatures[plan.slug] || [],
  };
};

const PricingCards = ({ yearly, currentPlanSlug }) => {
  const { getMethod } = useServices();

  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const loadPlans = async () => {
      try {
        setLoading(true);

        const response = await getMethod("/plans");

        if (mounted) {
          const apiPlans = response?.data?.data || [];

          setPlans(apiPlans.map(normalizePlan));
        }
      } catch (error) {
        console.error("Error loading plans:", error);

        if (mounted) {
          setPlans([]);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadPlans();

    return () => {
      mounted = false;
    };
  }, [getMethod]);

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: 200,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (!plans.length) {
    return (
      <Typography color="text.secondary" sx={{ textAlign: "center", py: 4 }}>
        پلنی برای نمایش وجود ندارد.
      </Typography>
    );
  }

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          lg: "repeat(3, minmax(0, 1fr))",
        },
        gap: {
          xs: 1.5,
          sm: 2,
          lg: 2.5,
        },
        alignItems: "stretch",
      }}
    >
      {plans.map((plan) => (
        <PlanCard
          key={plan.id}
          plan={plan}
          yearly={yearly}
          current={currentPlanSlug === plan.id}
        />
      ))}
    </Box>
  );
};

export default PricingCards;
