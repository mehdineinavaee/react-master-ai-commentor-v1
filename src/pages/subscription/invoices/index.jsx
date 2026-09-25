import { Box } from "@mui/material";
import { ReceiptLongRounded } from "@mui/icons-material";

import PageHeader from "../../components/PageHeader";
import TransactionList from "./components/TransactionList";
import { invoices } from "./data/invoicesData";

const Invoices = () => {
  return (
    <Box>
      <PageHeader
        title="فاکتورها"
        description="مشاهده و دریافت فاکتورهای پرداخت"
        icon={ReceiptLongRounded}
      />

      <TransactionList items={invoices} type="invoice" />
    </Box>
  );
};

export default Invoices;
