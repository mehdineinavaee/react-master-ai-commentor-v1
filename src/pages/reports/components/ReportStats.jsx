import { Grid } from "@mui/material";

import StatCard from "../../../components/StatCard";

const ReportStats = ({ stats }) => {
  return (
    <Grid container spacing={2.5}>
      {stats.map((item) => (
        <Grid key={item.id} size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title={item.title}
            value={item.value.toLocaleString("fa-IR")}
            icon={item.icon}
          />
        </Grid>
      ))}
    </Grid>
  );
};

export default ReportStats;
