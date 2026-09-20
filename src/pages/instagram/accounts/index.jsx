import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Typography,
  Avatar,
  Chip,
} from "@mui/material";

import { Instagram, AddRounded, MoreVertRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const accounts = [
  {
    username: "@my_business",
    name: "My Business",
    status: "فعال",
  },
  {
    username: "@my_shop",
    name: "My Shop",
    status: "فعال",
  },
  {
    username: "@my_brand",
    name: "My Brand",
    status: "غیرفعال",
  },
];

const InstagramAccounts = () => {
  return (
    <Box>
      <PageHeader
        title="اکانت‌های اینستاگرام"
        description="مدیریت اکانت‌های متصل به سیستم"
        icon={Instagram}
        action={
          <Button variant="contained" startIcon={<AddRounded />}>
            افزودن اکانت
          </Button>
        }
      />

      <Grid container spacing={2.5}>
        {accounts.map((account) => (
          <Grid xs={12} sm={6} lg={4} key={account.username}>
            <Card
              sx={{
                borderRadius: 4,
                border: 1,
                borderColor: "divider",
              }}
            >
              <CardContent>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                  }}
                >
                  <Avatar
                    sx={{
                      width: 56,
                      height: 56,
                      bgcolor: "primary.main",
                    }}
                  >
                    <Instagram />
                  </Avatar>

                  <Box sx={{ flex: 1 }}>
                    <Typography fontWeight={700}>{account.name}</Typography>

                    <Typography variant="body2" color="text.secondary">
                      {account.username}
                    </Typography>
                  </Box>

                  <MoreVertRounded />
                </Box>

                <Box sx={{ mt: 3 }}>
                  <Chip
                    label={account.status}
                    size="small"
                    color={account.status === "فعال" ? "success" : "default"}
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default InstagramAccounts;
