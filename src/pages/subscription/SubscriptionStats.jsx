import { Grid } from "@mui/material";

import StatCard from "../../components/StatCard";
import { subscriptionStats } from "./data/subscriptionData";

const SubscriptionStats = () => {
  return (
    <Grid container spacing={2.5} sx={{ mb: { xs: 3, md: 4 } }}>
      {subscriptionStats.map((item) => (
        <Grid key={item.title} size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard {...item} />
        </Grid>
      ))}
    </Grid>
  );
};

export default SubscriptionStats;
