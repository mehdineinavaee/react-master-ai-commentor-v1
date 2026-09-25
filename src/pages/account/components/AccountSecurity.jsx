import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import { LockOutlined } from "@mui/icons-material";

const AccountSecurity = () => {
  return (
    <Card
      sx={{
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "none",
        overflow: "hidden",
      }}
    >
      <CardContent sx={{ p: { xs: 2.5, sm: 3, md: 4 } }}>
        <Stack spacing={2.5}>
          <Box>
            <Typography variant="h6" fontWeight={700}>
              امنیت حساب
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              برای تغییر رمز عبور یا تنظیمات امنیتی حساب اقدام کنید.
            </Typography>
          </Box>

          <Divider />

          <Button
            variant="outlined"
            size="large"
            startIcon={<LockOutlined />}
            href="/user/reset/password"
            sx={{
              alignSelf: "flex-start",
              borderRadius: 2.5,
              px: 2.5,
              fontWeight: 600,
            }}
          >
            تغییر رمز عبور
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default AccountSecurity;
