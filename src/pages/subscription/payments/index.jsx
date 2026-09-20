import { Box, Card, CardContent, Chip, Stack, Typography } from "@mui/material";

import { CreditCard } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const payments = [
  {
    id: "PAY-1024",
    amount: "۶۹۹,۰۰۰ تومان",
    date: "۱۴۰۵/۰۶/۱۲",
    method: "درگاه بانکی",
    status: "موفق",
  },
  {
    id: "PAY-0987",
    amount: "۶۹۹,۰۰۰ تومان",
    date: "۱۴۰۵/۰۵/۱۲",
    method: "درگاه بانکی",
    status: "موفق",
  },
  {
    id: "PAY-0941",
    amount: "۶۹۹,۰۰۰ تومان",
    date: "۱۴۰۵/۰۴/۱۲",
    method: "درگاه بانکی",
    status: "موفق",
  },
];

export default function SubscriptionPayments() {
  return (
    <Box>
      <PageHeader title="پرداخت‌ها" subtitle="تاریخچه پرداخت‌های اشتراک" />

      <Card>
        <CardContent>
          <Stack>
            {payments.map((payment, index) => (
              <Stack
                key={payment.id}
                direction="row"
                spacing={2}
                sx={{
                  alignItems: "center",
                  py: 2,
                  borderBottom: index < payments.length - 1 ? 1 : 0,
                  borderColor: "divider",
                }}
              >
                <CreditCard color="primary" />

                <Box sx={{ flex: 1 }}>
                  <Typography fontWeight={600}>{payment.id}</Typography>

                  <Typography variant="body2" color="text.secondary">
                    {payment.date} • {payment.method}
                  </Typography>
                </Box>

                <Typography fontWeight={600}>{payment.amount}</Typography>

                <Chip label={payment.status} color="success" size="small" />
              </Stack>
            ))}
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
