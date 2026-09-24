import { useState } from "react";

import PageHeader from "../../../components/PageHeader";
import CurrentPlan from "./components/current_plan";

import { Box } from "@mui/material";

import Billing from "./components/billing";
import PricingCards from "./components/pricing_cards";
import Comparision from "./components/comparision";

const SubscriptionPlans = () => {
  const [yearly, setYearly] = useState(false);

  return (
    <Box>
      {/* Header */}
      <PageHeader
        title="اشتراک و پلن‌ها"
        description="پلن مناسب کسب‌وکار خود را انتخاب کنید"
      />

      {/* CURRENT PLAN */}
      <CurrentPlan />

      {/* BILLING */}
      <Billing yearly={yearly} setYearly={setYearly} />

      {/* PRICING CARDS */}
      <PricingCards yearly={yearly} />

      {/* COMPARISON */}
      <Comparision />
    </Box>
  );
};

export default SubscriptionPlans;
