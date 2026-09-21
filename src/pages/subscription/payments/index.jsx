import {
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

import { CreditCardRounded } from "@mui/icons-material";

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

const SubscriptionPayments = () => {
  return (
    <Box>
      <PageHeader
        title="پرداخت‌ها"
        description="تاریخچه پرداخت‌های اشتراک"
        icon={CreditCardRounded}
      />

      <Card
        sx={{
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          boxShadow: "none",
          overflow: "hidden",
        }}
      >
        <CardContent sx={{ p: 0 }}>
          {payments.map((payment, index) => (
            <Box key={payment.id}>
              <Box
                sx={{
                  px: { xs: 2, sm: 2.5, md: 3 },
                  py: 2.5,
                  transition: "background-color 0.2s ease",
                  "&:hover": {
                    bgcolor: "action.hover",
                  },
                }}
              >
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={2}
                  sx={{
                    alignItems: {
                      xs: "stretch",
                      sm: "center",
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      flexShrink: 0,
                      borderRadius: 2,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      bgcolor: "action.hover",
                      color: "primary.main",
                    }}
                  >
                    <CreditCardRounded fontSize="small" />
                  </Box>

                  <Box
                    sx={{
                      flex: 1,
                      minWidth: 0,
                    }}
                  >
                    <Typography variant="subtitle1" fontWeight={700}>
                      {payment.id}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 0.5 }}
                    >
                      {payment.date} • {payment.method}
                    </Typography>
                  </Box>

                  <Stack
                    direction={{
                      xs: "row",
                      sm: "column",
                      md: "row",
                    }}
                    spacing={1.5}
                    sx={{
                      alignItems: {
                        xs: "center",
                        sm: "flex-end",
                        md: "center",
                      },
                      justifyContent: {
                        xs: "space-between",
                        sm: "flex-end",
                        md: "initial",
                      },
                    }}
                  >
                    <Typography fontWeight={700} sx={{ whiteSpace: "nowrap" }}>
                      {payment.amount}
                    </Typography>

                    <Chip
                      label={payment.status}
                      color="success"
                      size="small"
                      sx={{
                        borderRadius: 1.5,
                        fontWeight: 600,
                      }}
                    />
                  </Stack>
                </Stack>
              </Box>

              {index < payments.length - 1 && <Divider />}
            </Box>
          ))}
        </CardContent>
      </Card>
    </Box>
  );
};

export default SubscriptionPayments;
