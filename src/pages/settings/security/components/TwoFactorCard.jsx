import { Box, Switch, Typography } from "@mui/material";
import { LockOutlined } from "@mui/icons-material";

import SecurityCard from "./SecurityCard";

export default function TwoFactorCard({ enabled, onChange }) {
  return (
    <SecurityCard
      icon={LockOutlined}
      title="احراز هویت دو مرحله‌ای"
      description="برای ورود به حساب یک مرحله امنیتی اضافه کنید."
    >
      <Box
        sx={{
          p: 2,
          borderRadius: 2.5,
          bgcolor: "action.hover",
          border: "1px solid",
          borderColor: "divider",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="body1" fontWeight={600}>
            فعال‌سازی احراز هویت دو مرحله‌ای
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            امنیت بیشتری برای ورود به حساب شما فراهم می‌کند.
          </Typography>
        </Box>

        <Switch checked={enabled} onChange={onChange} color="primary" />
      </Box>
    </SecurityCard>
  );
}
