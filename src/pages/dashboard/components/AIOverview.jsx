import React from "react";
import {
  Box,
  Card,
  CardContent,
  Divider,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";
import { AutoAwesomeOutlined } from "@mui/icons-material";

const AIOverview = () => {
  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        overflow: "hidden",
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Stack
          direction="row"
          spacing={1.5}
          sx={{
            mb: 2.5,
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              width: 42,
              height: 42,
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "secondary.main",
              color: "secondary.contrastText",
            }}
          >
            <AutoAwesomeOutlined />
          </Box>

          <Box>
            <Typography variant="h6" fontWeight={700}>
              هوش مصنوعی
            </Typography>

            <Typography variant="caption" color="text.secondary">
              عملکرد دستیار هوشمند
            </Typography>
          </Box>
        </Stack>

        <Box sx={{ mb: 2.5 }}>
          <Stack
            direction="row"
            sx={{
              mb: 1,
              justifyContent: "space-between",
            }}
          >
            <Typography variant="body2">پاسخ‌های موفق</Typography>

            <Typography variant="body2" fontWeight={700}>
              87%
            </Typography>
          </Stack>

          <LinearProgress
            variant="determinate"
            value={87}
            sx={{
              height: 8,
              borderRadius: 10,
            }}
          />
        </Box>

        <Stack spacing={1.5}>
          <Stack direction="row" sx={{ justifyContent: "space-between" }}>
            <Typography variant="body2" color="text.secondary">
              پیام‌های تحلیل‌شده
            </Typography>

            <Typography fontWeight={600}>1,842</Typography>
          </Stack>

          <Divider />

          <Stack direction="row" sx={{ justifyContent: "space-between" }}>
            <Typography variant="body2" color="text.secondary">
              پاسخ‌های تولیدشده
            </Typography>

            <Typography fontWeight={600}>1,284</Typography>
          </Stack>

          <Divider />

          <Stack direction="row" sx={{ justifyContent: "space-between" }}>
            <Typography variant="body2" color="text.secondary">
              میانگین زمان پاسخ
            </Typography>

            <Typography fontWeight={600}>2.4 ثانیه</Typography>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default AIOverview;
