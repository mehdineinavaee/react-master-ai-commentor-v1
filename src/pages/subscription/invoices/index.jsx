import {
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  Typography,
} from "@mui/material";

import { Download, ReceiptLong } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const invoices = [
  {
    id: "INV-1024",
    date: "۱۴۰۵/۰۶/۱۲",
    amount: "۶۹۹,۰۰۰ تومان",
  },
  {
    id: "INV-0987",
    date: "۱۴۰۵/۰۵/۱۲",
    amount: "۶۹۹,۰۰۰ تومان",
  },
  {
    id: "INV-0941",
    date: "۱۴۰۵/۰۴/۱۲",
    amount: "۶۹۹,۰۰۰ تومان",
  },
];

export default function SubscriptionInvoices() {
  return (
    <Box>
      <PageHeader
        title="فاکتورها"
        subtitle="مشاهده و دریافت فاکتورهای پرداخت"
      />

      <Card>
        <CardContent>
          <Stack>
            {invoices.map((invoice, index) => (
              <Stack
                key={invoice.id}
                direction="row"
                spacing={2}
                sx={{
                  alignItems: "center",
                  py: 2,
                  borderBottom: index < invoices.length - 1 ? 1 : 0,
                  borderColor: "divider",
                }}
              >
                <ReceiptLong color="primary" />

                <Box sx={{ flex: 1 }}>
                  <Typography fontWeight={600}>{invoice.id}</Typography>

                  <Typography variant="body2" color="text.secondary">
                    {invoice.date}
                  </Typography>
                </Box>

                <Typography>{invoice.amount}</Typography>

                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<Download />}
                >
                  دریافت
                </Button>
              </Stack>
            ))}
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
