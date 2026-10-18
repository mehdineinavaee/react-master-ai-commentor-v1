import { useCallback, useEffect, useState } from "react";
import { Alert, Box, Grid } from "@mui/material";
import {
  AutoAwesomeRounded,
  MenuBookRounded,
  PsychologyRounded,
  SmartToyRounded,
} from "@mui/icons-material";

import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";
import useServices from "../../utils/useServices";

import AIUsage from "./components/AIUsage";
import AIServiceStatus from "./components/AIServiceStatus";

const AI = () => {
  const { getMethod } = useServices();

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getMethod("/ai");
      const data = response?.data;

      if (response?.status >= 200 && response?.status <= 206) {
        setDashboard(data?.data ?? data);
        return;
      }

      setError("دریافت اطلاعات داشبورد AI انجام نشد.");
    } catch (err) {
      console.error("Error loading AI dashboard:", err);

      setError(
        err?.response?.data?.message ||
          "دریافت اطلاعات داشبورد AI با خطا مواجه شد.",
      );
    } finally {
      setLoading(false);
    }
  }, [getMethod]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const requests = dashboard?.requests ?? {};
  const model = dashboard?.model ?? "gpt";
  const enabled = dashboard?.enabled ?? false;
  const knowledgeCount = dashboard?.knowledge_count ?? 0;

  const modelNames = {
    gpt: "GPT",
    gemini: "Gemini",
    claude: "Claude",
  };

  const stats = [
    {
      title: "درخواست‌های AI",
      value: requests?.used ?? 0,
      description: "در این ماه",
      icon: SmartToyRounded,
    },
    {
      title: "منابع دانش",
      value: knowledgeCount,
      description: "منبع ثبت شده",
      icon: MenuBookRounded,
    },
    {
      title: "مدل فعال",
      value: modelNames[model] ?? model,
      description: "مدل پردازش",
      icon: PsychologyRounded,
    },
    {
      title: "وضعیت AI",
      value: enabled ? "فعال" : "غیرفعال",
      description: "وضعیت سرویس",
      icon: AutoAwesomeRounded,
    },
  ];

  const usagePercentage =
    requests?.limit > 0
      ? Math.min(100, Math.round((requests.used / requests.limit) * 100))
      : 0;

  return (
    <Box>
      <PageHeader
        title="هوش مصنوعی"
        description="مدیریت و کنترل قابلیت‌های هوشمند سیستم"
        icon={SmartToyRounded}
      />

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={2.5}>
        {stats.map((item) => (
          <Grid
            key={item.title}
            size={{
              xs: 12,
              sm: 6,
              lg: 3,
            }}
          >
            <StatCard {...item} />
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={2.5} sx={{ mt: 0.5 }}>
        <Grid
          size={{
            xs: 12,
            md: 8,
          }}
        >
          <AIUsage
            used={requests?.used ?? 0}
            limit={requests?.limit ?? null}
            remaining={requests?.remaining ?? null}
            percentage={usagePercentage}
            loading={loading}
          />
        </Grid>

        <Grid
          size={{
            xs: 12,
            md: 4,
          }}
        >
          <AIServiceStatus enabled={enabled} loading={loading} />
        </Grid>
      </Grid>
    </Box>
  );
};

export default AI;
