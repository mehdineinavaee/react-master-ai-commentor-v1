import React from "react";
import { Box, Card, CardContent, Stack, Typography } from "@mui/material";
import { TrendingUpOutlined } from "@mui/icons-material";

const StatCard = ({ title, value, change, icon: Icon }) => {
  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        backgroundColor: "background.paper",
        transition: "all 0.2s ease",

        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: (theme) => theme.shadow?.sm || 2,
        },
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Stack
          direction="row"
          spacing={2}
          sx={{
            alignItems: "flex-start",
            justifyContent: "space-between",
          }}
        >
          <Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              {title}
            </Typography>

            <Typography
              variant="h4"
              fontWeight={700}
              sx={{
                lineHeight: 1.2,
                mb: 1,
              }}
            >
              {value}
            </Typography>

            {change && (
              <Stack
                direction="row"
                spacing={0.5}
                sx={{ alignItems: "center" }}
              >
                <TrendingUpOutlined fontSize="small" color="success" />

                <Typography
                  variant="caption"
                  color="success.main"
                  fontWeight={600}
                >
                  {change}
                </Typography>

                <Typography variant="caption" color="text.secondary">
                  نسبت به ماه قبل
                </Typography>
              </Stack>
            )}
          </Box>

          <Box
            sx={{
              width: 46,
              height: 46,
              borderRadius: 2.5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "primary.main",
              color: "primary.contrastText",
            }}
          >
            {Icon && <Icon />}
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default StatCard;
