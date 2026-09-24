import PageHeader from "../../../../../components/PageHeader";
import { Box, Paper } from "@mui/material";
import ComparisonRow from "./ComparisonRow";

const Comparision = () => {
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
        <Box sx={{ minWidth: 700 }}>
          <ComparisonRow
            title="دایرکت خودکار"
            values={["۱,۰۰۰", "۵,۰۰۰", "۲۰,۰۰۰", "اختصاصی"]}
            header
          />

          <ComparisonRow
            title="تعداد پیج"
            values={["۱", "۳", "۱۰", "اختصاصی"]}
          />

          <ComparisonRow
            title="پاسخ هوشمند AI"
            values={[false, true, true, true]}
          />

          <ComparisonRow title="Follow-up" values={[false, true, true, true]} />

          <ComparisonRow
            title="سناریوی فروش"
            values={[false, true, true, true]}
          />

          <ComparisonRow title="API" values={[false, false, true, true]} />
        </Box>
      </Paper>
    </Box>
  );
};

export default Comparision;
