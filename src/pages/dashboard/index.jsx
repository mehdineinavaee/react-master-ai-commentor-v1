import { Box, Typography } from "@mui/material";

import StatCard from "../../components/StatCard";
import AutomationActivity from "./components/AutomationActivity";
import AIOverview from "./components/AIOverview";
import InstagramAccounts from "./components/InstagramAccounts";
import RecentActivities from "./components/RecentActivities";
import ActiveAutomations from "./components/ActiveAutomations";

import { automationStats } from "./data/dashboardData";
import ReverbTest from "../../components/ReverbTest";

const Dashboard = () => {
  return (
    <Box
      sx={{
        width: "100%",
        pb: 4,
      }}
    >
      {/* Header */}
      <ReverbTest />
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" fontWeight={700} sx={{ mb: 0.75 }}>
          داشبورد
        </Typography>

        <Typography variant="body2" color="text.secondary">
          نمای کلی عملکرد حساب‌های اینستاگرام و اتوماسیون‌های شما
        </Typography>
      </Box>

      {/* Statistics */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(4, 1fr)",
          },
          gap: 2,
          mb: 3,
        }}
      >
        {automationStats.map((item) => (
          <StatCard
            key={item.title}
            title={item.title}
            value={item.value}
            change={item.change}
            icon={item.icon}
          />
        ))}
      </Box>

      {/* Automation + AI */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(0, 2fr) minmax(320px, 1fr)",
          },
          gap: 2,
          mb: 3,
        }}
      >
        <AutomationActivity />
        <AIOverview />
      </Box>

      {/* Instagram */}
      <InstagramAccounts />

      {/* Bottom */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "repeat(2, 1fr)",
          },
          gap: 2,
        }}
      >
        <RecentActivities />
        <ActiveAutomations />
      </Box>
    </Box>
  );
};

export default Dashboard;
