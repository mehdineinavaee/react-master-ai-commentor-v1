import {
  Box,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";

import { aiUsage } from "../data/aiData";

const AIUsage = () => {
  return (
    <Card
      sx={{
        height: "100%",
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "none",
        overflow: "hidden",
      }}
    >
      <CardContent
        sx={{
          p: {
            xs: 2.5,
            sm: 3,
          },
        }}
      >
        <Stack spacing={2.5}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: {
                xs: "flex-start",
                sm: "center",
              },
              flexDirection: {
                xs: "column",
                sm: "row",
              },
              gap: 1.5,
            }}
          >
            <Box>
              <Typography variant="h6" fontWeight={700}>
                {aiUsage.title}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.5 }}
              >
                {aiUsage.description}
              </Typography>
            </Box>

            <Chip
              label={aiUsage.label}
              color="primary"
              sx={{
                borderRadius: 1.5,
                fontWeight: 600,
              }}
            />
          </Box>

          <LinearProgress
            variant="determinate"
            value={aiUsage.percentage}
            sx={{
              height: 9,
              borderRadius: 5,
            }}
          />
        </Stack>
      </CardContent>
    </Card>
  );
};

export default AIUsage;
