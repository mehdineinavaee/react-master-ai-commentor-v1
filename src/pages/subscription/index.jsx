import { useState } from "react";
import { Box } from "@mui/material";
import { WorkspacePremiumRounded } from "@mui/icons-material";

import PageHeader from "../../components/PageHeader";

import SubscriptionStats from "./SubscriptionStats";
import CurrentPlan from "./components/CurrentPlan";
import BillingCycle from "./components/BillingCycle";
import PricingCards from "./components/PricingCards";
import Comparison from "./components/Comparison";

const Subscription = () => {
  const [yearly, setYearly] = useState(false);

  return (
    <Box>
      <PageHeader
        title="اشتراک"
        description="مدیریت پلن، پرداخت‌ها و فاکتورهای حساب"
        icon={WorkspacePremiumRounded}
      />

      <SubscriptionStats />

      <CurrentPlan />

      <BillingCycle yearly={yearly} setYearly={setYearly} />

      <PricingCards yearly={yearly} />

      <Comparison />
    </Box>
  );
};

export default Subscription;
