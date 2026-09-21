import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

import { DownloadRounded, ReceiptLongRounded } from "@mui/icons-material";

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

const SubscriptionInvoices = () => {
  return (
    <Box>
      <PageHeader
        title="فاکتورها"
        description="مشاهده و دریافت فاکتورهای پرداخت"
        icon={ReceiptLongRounded}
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
          {invoices.map((invoice, index) => (
            <Box key={invoice.id}>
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
                    <ReceiptLongRounded fontSize="small" />
                  </Box>

                  <Box
                    sx={{
                      flex: 1,
                      minWidth: 0,
                    }}
                  >
                    <Typography variant="subtitle1" fontWeight={700}>
                      {invoice.id}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 0.5 }}
                    >
                      {invoice.date}
                    </Typography>
                  </Box>

                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={1.5}
                    sx={{
                      alignItems: {
                        xs: "stretch",
                        sm: "center",
                      },
                      justifyContent: "space-between",
                    }}
                  >
                    <Typography fontWeight={700} sx={{ whiteSpace: "nowrap" }}>
                      {invoice.amount}
                    </Typography>

                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<DownloadRounded />}
                      sx={{
                        borderRadius: 2,
                        fontWeight: 600,
                        whiteSpace: "nowrap",
                      }}
                    >
                      دریافت
                    </Button>
                  </Stack>
                </Stack>
              </Box>

              {index < invoices.length - 1 && <Divider />}
            </Box>
          ))}
        </CardContent>
      </Card>
    </Box>
  );
};

export default SubscriptionInvoices;
