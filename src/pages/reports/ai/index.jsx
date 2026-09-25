import { Box, Grid } from "@mui/material";
import { SmartToyRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import StatCard from "../../../components/StatCard";
import AIUsageCard from "./components/AIUsageCard";
import { aiReportStats } from "./data/aiReportsData";

const AIReports = () => {
  return (
    <Box>
      <PageHeader
        title="گزارش AI"
        description="بررسی مصرف و عملکرد هوش مصنوعی"
        icon={SmartToyRounded}
      />

      <Grid container spacing={2.5}>
        {aiReportStats.map((item) => (
          <Grid key={item.title} size={{ xs: 12, sm: 6, lg: 3 }}>
            <StatCard {...item} />
          </Grid>
        ))}
      </Grid>

      <AIUsageCard />
    </Box>
  );
};

export default AIReports;
