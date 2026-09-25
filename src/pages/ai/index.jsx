import { Box, Grid } from "@mui/material";
import { SmartToyRounded } from "@mui/icons-material";

import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";

import AIUsage from "./components/AIUsage";
import AIServiceStatus from "./components/AIServiceStatus";

import { aiStats } from "./data/aiData";

const AI = () => {
  return (
    <Box>
      <PageHeader
        title="هوش مصنوعی"
        description="مدیریت و کنترل قابلیت‌های هوشمند سیستم"
        icon={SmartToyRounded}
      />

      <Grid container spacing={2.5}>
        {aiStats.map((item) => (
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
          <AIUsage />
        </Grid>

        <Grid
          size={{
            xs: 12,
            md: 4,
          }}
        >
          <AIServiceStatus />
        </Grid>
      </Grid>
    </Box>
  );
};

export default AI;
