import { useEffect, useState } from "react";
import { Box, Button } from "@mui/material";
import { AssessmentRounded, SettingsRounded } from "@mui/icons-material";

import PageHeader from "../../components/PageHeader";
import ReportStats from "./components/ReportStats";
import ReportSettings from "./components/ReportSettings";
import WeeklyActivity from "./components/WeeklyActivity";
import { defaultStats, defaultWeeklyActivity } from "./data/reportsData";

const STORAGE_KEY = "reports-settings";

const Reports = () => {
  const [stats, setStats] = useState(defaultStats);
  const [weeklyActivity, setWeeklyActivity] = useState(defaultWeeklyActivity);
  const [showSettings, setShowSettings] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);

      if (!stored) return;

      const parsed = JSON.parse(stored);

      if (parsed.stats) {
        setStats(
          defaultStats.map((item) => {
            const storedItem = parsed.stats.find((stat) => stat.id === item.id);

            return storedItem ? { ...item, value: storedItem.value } : item;
          }),
        );
      }

      if (parsed.weeklyActivity) {
        setWeeklyActivity(
          defaultWeeklyActivity.map((item) => {
            const storedItem = parsed.weeklyActivity.find(
              (activity) => activity.day === item.day,
            );

            return storedItem ? { ...item, value: storedItem.value } : item;
          }),
        );
      }
    } catch (error) {
      console.error("خطا در خواندن گزارش‌ها:", error);
    }
  }, []);

  const handleStatChange = (id, value) => {
    const numericValue = Math.max(0, Number(value.replace(/[^0-9]/g, "")) || 0);

    setStats((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, value: numericValue } : item,
      ),
    );

    setSaved(false);
  };

  const handleActivityChange = (day, value) => {
    const numericValue = Math.max(0, Number(value.replace(/[^0-9]/g, "")) || 0);

    setWeeklyActivity((prev) =>
      prev.map((item) =>
        item.day === day ? { ...item, value: numericValue } : item,
      ),
    );

    setSaved(false);
  };

  const handleSave = () => {
    const data = {
      stats: stats.map(({ id, value }) => ({
        id,
        value,
      })),
      weeklyActivity,
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

    setSaved(true);
  };

  return (
    <Box>
      <PageHeader
        title="گزارش‌ها"
        description="گزارش عملکرد سرویس‌ها و فعالیت‌های سیستم"
        icon={AssessmentRounded}
        action={
          <Button
            variant={showSettings ? "outlined" : "contained"}
            size="large"
            startIcon={<SettingsRounded />}
            onClick={() => setShowSettings((prev) => !prev)}
            sx={{
              borderRadius: 2.5,
              px: 2,
              fontWeight: 600,
              boxShadow: "none",
              "&:hover": {
                boxShadow: "none",
              },
            }}
          >
            {showSettings ? "بستن تنظیمات" : "تنظیم گزارش"}
          </Button>
        }
      />

      <ReportStats stats={stats} />

      {showSettings && (
        <ReportSettings
          stats={stats}
          weeklyActivity={weeklyActivity}
          saved={saved}
          onStatChange={handleStatChange}
          onActivityChange={handleActivityChange}
          onSave={handleSave}
        />
      )}

      <WeeklyActivity weeklyActivity={weeklyActivity} />
    </Box>
  );
};

export default Reports;
