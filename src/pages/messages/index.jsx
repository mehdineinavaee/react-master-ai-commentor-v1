import { Box, Grid } from "@mui/material";
import { MessageRounded } from "@mui/icons-material";

import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";
import { messageStats } from "./data/messagesData";

const Messages = () => {
  return (
    <Box>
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
            <StatCard title={item.title} value={item.value} icon={item.icon} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Messages;
