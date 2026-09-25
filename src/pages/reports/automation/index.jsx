import { Box } from "@mui/material";
import { AutoAwesomeRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import StatCard from "../../../components/StatCard";
import { automationReportStats } from "./data/automationReportsData";

const AutomationReports = () => {
  return (
    <Box>
      <PageHeader
        title="گزارش اتوماسیون"
        description="بررسی عملکرد اتوماسیون‌ها"
        icon={AutoAwesomeRounded}
      />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(4, 1fr)",
          },
          gap: 2.5,
        }}
      >
        {automationReportStats.map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </Box>
    </Box>
  );
};

export default AutomationReports;
