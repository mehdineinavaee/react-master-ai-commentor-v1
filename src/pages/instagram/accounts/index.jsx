import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Typography,
  Avatar,
  Chip,
  IconButton,
  Divider,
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
          <Button
            variant="contained"
            startIcon={<AddRounded />}
            sx={{
              borderRadius: 2.5,
              px: 2,
              py: 1,
              fontWeight: 600,
              boxShadow: "none",
            }}
          >
            افزودن اکانت
          </Button>
        }
      />

      <Grid container spacing={2.5}>
        {accounts.map((account) => {
          const isActive = account.status === "فعال";

          return (
            <Grid key={account.username} size={{ xs: 12, sm: 6, lg: 4 }}>
              <Card
                sx={{
                  height: "100%",
                  borderRadius: 3,
                  border: "1px solid",
                  borderColor: "divider",
                  boxShadow: "none",
                  transition: "all 0.2s ease",
                  overflow: "hidden",

                  "&:hover": {
                    borderColor: "primary.main",
                    boxShadow: 3,
                    transform: "translateY(-2px)",
                  },
                }}
              >
                <CardContent sx={{ p: 2.5 }}>
                  {/* Header */}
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
                        flexShrink: 0,
                        background:
                          "linear-gradient(135deg, #833AB4, #E1306C, #F77737)",
                      }}
                    >
                      <Instagram sx={{ fontSize: 28 }} />
                    </Avatar>

                    <Box
                      sx={{
                        flex: 1,
                        minWidth: 0,
                      }}
                    >
                      <Typography variant="subtitle1" fontWeight={700} noWrap>
                        {account.name}
                      </Typography>

                      <Typography variant="body2" color="text.secondary" noWrap>
                        {account.username}
                      </Typography>
                    </Box>

                    <IconButton
                      size="small"
                      sx={{
                        color: "text.secondary",
                        flexShrink: 0,
                      }}
                    >
                      <MoreVertRounded />
                    </IconButton>
                  </Box>

                  <Divider sx={{ my: 2.5 }} />

                  {/* Footer */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      وضعیت اتصال
                    </Typography>

                    <Chip
                      label={account.status}
                      size="small"
                      color={isActive ? "success" : "default"}
                      variant={isActive ? "filled" : "outlined"}
                      sx={{
                        fontWeight: 600,
                        borderRadius: 1.5,
                      }}
                    />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

export default InstagramAccounts;
