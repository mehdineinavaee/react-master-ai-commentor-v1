import { Box, Card, CardContent, Chip, Stack, Typography } from "@mui/material";
import { SpeedRounded } from "@mui/icons-material";

import { aiServiceStatus } from "../data/aiData";

const AIServiceStatus = () => {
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
        <Stack spacing={2}>
          <Box
            sx={{
              width: 44,
              height: 44,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 2,
              bgcolor: "action.hover",
              color: "primary.main",
            }}
          >
            <SpeedRounded />
          </Box>

          <Box>
            <Typography variant="h6" fontWeight={700}>
              {aiServiceStatus.title}
            </Typography>

            <Chip
              label={aiServiceStatus.label}
              color="success"
              size="small"
              sx={{
                mt: 1.5,
                borderRadius: 1.5,
                fontWeight: 600,
              }}
            />
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default AIServiceStatus;
