import { Box } from "@mui/material";

import PlanCard from "./PlanCard";

const plans = [
  {
    id: "starter",
    name: "Starter",
    description: "برای شروع اتوماسیون",
    price: 399000,
    messages: "1,000",
    pages: "1",
    features: [
      "۱,۰۰۰ دایرکت در ماه",
      "پاسخ خودکار به کامنت",
      "کلمات کلیدی",
      "۱ پیج اینستاگرام",
      "گزارش عملکرد",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    description: "مناسب برای کسب‌وکارهای در حال رشد",
    price: 899000,
    messages: "5,000",
    pages: "3",
    popular: true,
    features: [
      "۵,۰۰۰ دایرکت در ماه",
      "پاسخ هوشمند با AI",
      "پاسخ به کامنت‌ها",
      "Follow-up خودکار",
      "۳ پیج اینستاگرام",
      "سناریوهای فروش",
      "گزارش کمپین",
      "پشتیبانی اولویت‌دار",
    ],
  },
  {
    id: "business",
    name: "Business",
    description: "برای برندها و فروشگاه‌های حرفه‌ای",
    price: 1990000,
    messages: "20,000",
    pages: "10",
    features: [
      "۲۰,۰۰۰ دایرکت در ماه",
      "AI پیشرفته",
      "سناریوی فروش هوشمند",
      "Follow-up چندمرحله‌ای",
      "۱۰ پیج اینستاگرام",
      "تقسیم‌بندی مشتریان",
      "Analytics پیشرفته",
      "API",
      "پشتیبانی اختصاصی",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "برای سازمان‌ها و آژانس‌ها",
    price: null,
    messages: "اختصاصی",
    pages: "اختصاصی",
    features: [
      "ظرفیت اختصاصی",
      "تعداد پیج اختصاصی",
      "AI اختصاصی",
      "سناریوهای سفارشی",
      "API و Webhook",
      "اتصال به CRM",
      "مدیریت تیم",
      "SLA اختصاصی",
      "Account Manager",
    ],
  },
];

const PricingCards = ({ yearly }) => {
  const currentPlan = "growth";

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          lg: "repeat(4, minmax(0, 1fr))",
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
          current={currentPlan === plan.id}
        />
      ))}
    </Box>
  );
};

export default PricingCards;
