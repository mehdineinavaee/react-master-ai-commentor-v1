import { Box, Card, CardContent, Grid, Typography } from "@mui/material";

import {
  ChatRounded,
  AutoAwesomeRounded,
  BlockRounded,
  CheckCircleRounded,
} from "@mui/icons-material";

import PageHeader from "../../components/PageHeader";

const Comments = () => {
  const stats = [
    {
      title: "کل کامنت‌ها",
      value: "12,840",
      icon: ChatRounded,
    },
    {
      title: "پاسخ داده شده",
      value: "9,421",
      icon: CheckCircleRounded,
    },
    {
      title: "پاسخ خودکار",
      value: "7,820",
      icon: AutoAwesomeRounded,
    },
    {
      title: "منتظر بررسی",
      value: "183",
      icon: BlockRounded,
    },
  ];

  return (
    <Box>
      <PageHeader
        title="کامنت‌ها"
        description="مدیریت و بررسی کامنت‌های اینستاگرام"
        icon={ChatRounded}
      />

      <Grid container spacing={2.5}>
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <Grid xs={12} sm={6} lg={3} key={item.title}>
              <Card
                sx={{
                  borderRadius: 4,
                  border: 1,
                  borderColor: "divider",
                }}
              >
                <CardContent>
                  <Icon color="primary" />

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 2 }}
                  >
                    {item.title}
                  </Typography>

                  <Typography variant="h4" fontWeight={800}>
                    {item.value}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

export default Comments;
