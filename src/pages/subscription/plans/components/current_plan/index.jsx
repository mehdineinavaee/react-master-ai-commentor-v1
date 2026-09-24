import {
  Box,
  Chip,
  LinearProgress,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import { Instagram, MessageRounded } from "@mui/icons-material";
import UsageBox from "./UsageBox";

const CurrentPlan = () => {
  return (
    <Paper
      elevation={0}
      sx={{
        mb: { xs: 3, md: 4 },
        p: { xs: 2, sm: 2.5, md: 3 },
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "none",
        overflow: "hidden",
      }}
    >
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={{ xs: 2.5, md: 3 }}
        sx={{
          alignItems: { xs: "stretch", md: "center" },
        }}
      >
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Stack
            direction="row"
            spacing={1}
            sx={{
              mb: 1,
              alignItems: "center",
            }}
          >
            <Typography fontWeight={800}>پلن فعلی شما</Typography>

            <Chip
              label="Growth"
              size="small"
              color="primary"
              sx={{
                height: 25,
                borderRadius: 1.5,
                fontWeight: 700,
              }}
            />
          </Stack>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            اشتراک شما تا ۳۰ روز دیگر فعال است.
          </Typography>

          <LinearProgress
            variant="determinate"
            value={64.8}
            sx={{
              height: 7,
              borderRadius: 10,
              bgcolor: "action.hover",
              "& .MuiLinearProgress-bar": {
                borderRadius: 10,
              },
            }}
          />

          <Stack
            direction="row"
            sx={{
              mt: 1,
              justifyContent: "space-between",
            }}
          >
            <Typography variant="caption" color="text.secondary">
              مصرف دایرکت
            </Typography>

            <Typography variant="caption" fontWeight={700}>
              3,240 / 5,000
            </Typography>
          </Stack>
        </Box>

        <Stack direction="row" spacing={{ xs: 1, sm: 2 }}>
          <UsageBox icon={<MessageRounded />} title="دایرکت" value="5,000" />

          <UsageBox icon={<Instagram />} title="پیج" value="3" />
        </Stack>
      </Stack>
    </Paper>
  );
};

export default CurrentPlan;
