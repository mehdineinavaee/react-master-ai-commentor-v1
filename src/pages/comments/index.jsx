import { Box, Grid } from "@mui/material";

import { ChatRounded } from "@mui/icons-material";

import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";

import { commentStats } from "./data/commentsData";

const Comments = () => {
  return (
    <Box>
      <PageHeader
        title="کامنت‌ها"
        description="مدیریت و بررسی کامنت‌های اینستاگرام"
        icon={ChatRounded}
      />

      <Grid container spacing={2.5}>
        {commentStats.map((item) => (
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
    </Box>
  );
};

export default Comments;
