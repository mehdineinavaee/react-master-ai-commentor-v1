import { useState } from "react";

import PageHeader from "../../../components/PageHeader";
import CurrentPlan from "../components/CurrentPlan";

import { Box } from "@mui/material";

import BillingCycle from "../components/BillingCycle";
import PricingCards from "../components/PricingCards";
import Comparision from "../components/Comparison";

const Plans = () => {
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

      {/* BillingCycle */}
      <BillingCycle yearly={yearly} setYearly={setYearly} />

      {/* PRICING CARDS */}
      <PricingCards yearly={yearly} />

      {/* COMPARISON */}
      <Comparision />
    </Box>
  );
};

export default Plans;
