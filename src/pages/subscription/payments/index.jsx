import { Box } from "@mui/material";
import { CreditCardRounded } from "@mui/icons-material";

import PageHeader from "../../components/PageHeader";
import TransactionList from "./components/TransactionList";
import { payments } from "./data/paymentsData";

const Payments = () => {
  return (
    <Box>
      <PageHeader
        title="پرداخت‌ها"
        description="تاریخچه پرداخت‌های اشتراک"
        icon={CreditCardRounded}
      />

      <TransactionList items={payments} type="payment" />
    </Box>
  );
};

export default Payments;
