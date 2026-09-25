import { Box, Grid } from "@mui/material";
import { MessageRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import StatCard from "../../../components/StatCard";
import { messageReportStats } from "./data/messageReportsData";

const MessageReports = () => {
  return (
    <Box>
      <PageHeader
        title="گزارش پیام‌ها"
        description="آمار و عملکرد پیام‌های اینستاگرام"
        icon={MessageRounded}
      />

      <Grid container spacing={2.5}>
        {messageReportStats.map((item) => (
          <Grid key={item.title} size={{ xs: 12, sm: 6, lg: 3 }}>
            <StatCard {...item} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default MessageReports;
