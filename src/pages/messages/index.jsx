import { useEffect, useState } from "react";
import { Box, Grid } from "@mui/material";
import { MessageRounded } from "@mui/icons-material";

import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";
import { createMessageStats } from "./data/messagesData";
import useServices from "../../utils/useServices";

const Messages = () => {
  const { getMethod } = useServices();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const loadStats = async () => {
      setLoading(true);

      try {
        const response = await getMethod("/instagram/conversations/stats");

        if (!mounted) {
          return;
        }

        setStats(response?.data?.data ?? {});
      } catch (error) {
        if (!mounted) {
          return;
        }

        setStats({});
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadStats();

    return () => {
      mounted = false;
    };
  }, []);

  const messageStats = createMessageStats(stats);

  return (
    <Box>
      {" "}
      <PageHeader
        title="پیام‌ها"
        description="مدیریت پیام‌ها و گفتگوهای اینستاگرام"
        icon={MessageRounded}
      />
      <Grid container spacing={2.5}>
        {messageStats.map((item) => (
          <Grid
            key={item.title}
            size={{
              xs: 12,
              sm: 6,
              lg: 3,
            }}
          >
            <StatCard
              title={item.title}
              value={loading ? "..." : item.value}
              icon={item.icon}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Messages;
