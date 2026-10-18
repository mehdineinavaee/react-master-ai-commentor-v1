import { Box, Paper } from "@mui/material";

import PageHeader from "../../../components/PageHeader";
import ComparisonRow from "./ComparisonRow";

const Comparison = () => {
  return (
    <Box sx={{ mt: { xs: 4, md: 6 } }}>
      <PageHeader title="مقایسه امکانات" />

      <Paper
        elevation={0}
        sx={{
          overflowX: "auto",
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 3,
          boxShadow: "none",
        }}
      >
        <Box sx={{ minWidth: 650 }}>
          <ComparisonRow
            title="دایرکت در ماه"
            values={["۱۰۰", "۵,۰۰۰", "۵۰,۰۰۰"]}
            header
          />

          <ComparisonRow title="تعداد پیج" values={["۱", "۵", "۲۰"]} />

          <ComparisonRow title="پاسخ هوشمند AI" values={[false, true, true]} />

          <ComparisonRow title="Follow-up" values={[false, true, true]} />

          <ComparisonRow title="سناریوی فروش" values={[false, true, true]} />

          <ComparisonRow title="API" values={[false, false, true]} />
        </Box>
      </Paper>
    </Box>
  );
};

export default Comparison;
