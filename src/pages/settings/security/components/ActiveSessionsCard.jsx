import { Button } from "@mui/material";
import { DevicesRounded, LogoutRounded } from "@mui/icons-material";

import SecurityCard from "./SecurityCard";

export default function ActiveSessionsCard({ onLogout }) {
  return (
    <SecurityCard
      icon={DevicesRounded}
      title="نشست‌های فعال"
      description="مدیریت دستگاه‌هایی که در حال حاضر به حساب شما وارد هستند."
    >
      <Button
        variant="outlined"
        size="large"
        color="error"
        startIcon={<LogoutRounded />}
        onClick={onLogout}
        sx={{
          alignSelf: "flex-start",
          borderRadius: 2.5,
          px: 2.5,
          fontWeight: 600,
        }}
      >
        خروج از سایر دستگاه‌ها
      </Button>
    </SecurityCard>
  );
}
