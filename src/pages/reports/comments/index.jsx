import { Box, Grid } from "@mui/material";
import { ChatRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import StatCard from "../../../components/StatCard";
import { commentReportStats } from "./data/commentReportsData";

const CommentReports = () => {
  return (
    <Box>
      <PageHeader
        title="گزارش کامنت‌ها"
        description="آمار و عملکرد کامنت‌ها"
        icon={ChatRounded}
      />

      <Grid container spacing={2.5}>
        {commentReportStats.map((item) => (
          <Grid key={item.title} size={{ xs: 12, sm: 6, lg: 3 }}>
            <StatCard {...item} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default CommentReports;
