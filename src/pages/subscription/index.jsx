import { Box, Card, CardContent, Grid, Stack, Typography } from "@mui/material";

import {
  CreditCardRounded,
  EventAvailableRounded,
  ReceiptLongRounded,
  WorkspacePremiumRounded,
} from "@mui/icons-material";

import PageHeader from "../../components/PageHeader";

const statistics = [
  {
    title: "پلن فعلی",
    value: "Professional",
    icon: WorkspacePremiumRounded,
  },
  {
    title: "تاریخ انقضا",
    value: "۱۴۰۵/۰۷/۱۵",
    icon: EventAvailableRounded,
  },
  {
    title: "پرداخت‌های انجام شده",
    value: "۱۲",
    icon: CreditCardRounded,
  },
  {
    title: "فاکتورها",
    value: "۸",
    icon: ReceiptLongRounded,
  },
];

const Subscription = () => {
  return (
    <Box>
      {/* Header */}
      <PageHeader
        title="اشتراک"
        description="مدیریت پلن، پرداخت‌ها و فاکتورهای حساب"
        icon={WorkspacePremiumRounded}
      />

      <Grid container spacing={2.5}>
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <Grid key={item.title} size={{ xs: 12, sm: 6, lg: 3 }}>
              <Card
                sx={{
                  height: "100%",
                  borderRadius: 3,
                  border: "1px solid",
                  borderColor: "divider",
                  boxShadow: "none",
                  overflow: "hidden",
                  transition: "border-color 0.2s ease",
                  "&:hover": {
                    borderColor: "primary.main",
                  },
                }}
              >
                <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
                  <Stack spacing={2}>
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: 2,
                        bgcolor: "action.hover",
                        color: "primary.main",
                      }}
                    >
                      <Icon />
                    </Box>

                    <Box>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mb: 0.5 }}
                      >
                        {item.title}
                      </Typography>

                      <Typography
                        variant="h6"
                        fontWeight={800}
                        sx={{
                          lineHeight: 1.3,
                        }}
                      >
                        {item.value}
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

export default Subscription;
