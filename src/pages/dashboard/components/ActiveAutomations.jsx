import React from "react";

import { Box, Card, CardContent, Chip, Stack, Typography } from "@mui/material";

import { activeAutomations } from "../data/dashboardData";

const ActiveAutomations = () => {
  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Stack
          direction="row"
          sx={{
            mb: 2,
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box>
            <Typography variant="h6" fontWeight={700}>
              اتوماسیون‌های فعال
            </Typography>

            <Typography variant="caption" color="text.secondary">
              قوانین در حال اجرا
            </Typography>
          </Box>

          <Chip
            label={`${activeAutomations.length} فعال`}
            color="success"
            size="small"
          />
        </Stack>

        <Stack spacing={1.5}>
          {activeAutomations.map((automation) => (
            <Box
              key={automation.id}
              sx={{
                p: 1.75,
                borderRadius: 2,
                backgroundColor: "action.hover",
              }}
            >
              <Stack
                direction="row"
                spacing={2}
                sx={{
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="body2" fontWeight={700} sx={{ mb: 0.5 }}>
                    {automation.title}
                  </Typography>

                  <Typography variant="caption" color="text.secondary">
                    {automation.trigger}
                  </Typography>
                </Box>

                <Typography
                  variant="body2"
                  fontWeight={700}
                  sx={{ whiteSpace: "nowrap" }}
                >
                  {automation.executions.toLocaleString("fa-IR")}
                </Typography>
              </Stack>
            </Box>
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
};

export default ActiveAutomations;
