import { useEffect, useState } from "react";
import { Box } from "@mui/material";
import { WorkspacePremiumRounded } from "@mui/icons-material";

import PageHeader from "../../components/PageHeader";
import useServices from "../../utils/useServices";

import SubscriptionStats from "./SubscriptionStats";
import CurrentPlan from "./components/CurrentPlan";
import BillingCycle from "./components/BillingCycle";
import PricingCards from "./components/PricingCards";
import Comparison from "./components/Comparison";

const Subscription = () => {
  const [yearly, setYearly] = useState(false);
  const [subscriptionData, setSubscriptionData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { getMethod } = useServices();

  useEffect(() => {
    let mounted = true;

    const loadSubscription = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await getMethod("/subscription");

        if (mounted) {
          setSubscriptionData(response?.data?.data ?? null);
        }
      } catch (err) {
        if (mounted) {
          setError(
            err?.response?.data?.message ||
              "دریافت اطلاعات اشتراک با خطا مواجه شد.",
          );
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadSubscription();

    return () => {
      mounted = false;
    };
  }, [getMethod]);

  return (
    <Box>
      <PageHeader
        title="اشتراک"
        description="مدیریت پلن، پرداخت‌ها و فاکتورهای حساب"
        icon={WorkspacePremiumRounded}
      />

      <SubscriptionStats
        data={subscriptionData}
        loading={loading}
        error={error}
      />

      <CurrentPlan data={subscriptionData} loading={loading} error={error} />

      <BillingCycle yearly={yearly} setYearly={setYearly} />

      <PricingCards
        yearly={yearly}
        currentPlanSlug={subscriptionData?.subscription?.plan?.slug}
      />

      <Comparison />
    </Box>
  );
};

export default Subscription;
