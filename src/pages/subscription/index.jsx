import { Box, Card, CardContent, Grid, Stack, Typography } from "@mui/material";

import {
  CreditCard,
  EventAvailable,
  ReceiptLong,
  WorkspacePremium,
} from "@mui/icons-material";

import PageHeader from "../../components/PageHeader";

const statistics = [
  {
    title: "پلن فعلی",
    value: "Professional",
    icon: <WorkspacePremium />,
  },
  {
    title: "تاریخ انقضا",
    value: "۱۴۰۵/۰۷/۱۵",
    icon: <EventAvailable />,
  },
  {
    title: "پرداخت‌های انجام شده",
    value: "۱۲",
    icon: <CreditCard />,
  },
  {
    title: "فاکتورها",
    value: "۸",
    icon: <ReceiptLong />,
  },
];

export default function Subscription() {
  return (
    <Box>
      <PageHeader
        title="اشتراک"
        subtitle="مدیریت پلن، پرداخت‌ها و فاکتورهای حساب"
      />

      <Grid container spacing={3}>
        {statistics.map((item) => (
          <Grid xs={12} sm={6} lg={3} key={item.title}>
            <Card>
              <CardContent>
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{ alignItems: "center" }}
                >
                  <Box sx={{ color: "primary.main" }}>{item.icon}</Box>

                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      {item.title}
                    </Typography>

                    <Typography variant="h6">{item.value}</Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
