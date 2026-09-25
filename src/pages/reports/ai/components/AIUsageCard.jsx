import {
  Box,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";

const AIUsageCard = () => {
  return (
    <Card
      sx={{
        mt: 2.5,
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "none",
        overflow: "hidden",
      }}
    >
      <CardContent sx={{ p: { xs: 2.5, sm: 3, md: 4 } }}>
        <Stack spacing={2}>
          <Box
            sx={{
              display: "flex",
              alignItems: {
                xs: "flex-start",
                sm: "center",
              },
              justifyContent: "space-between",
              gap: 1.5,
            }}
          >
            <Box>
              <Typography variant="h6" fontWeight={700}>
                مصرف اعتبار
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.5 }}
              >
                مصرف ماه جاری
              </Typography>
            </Box>

            <Chip
              label="72%"
              color="primary"
              size="small"
              sx={{
                borderRadius: 1.5,
                fontWeight: 700,
              }}
            />
          </Box>

          <LinearProgress
            variant="determinate"
            value={72}
            sx={{
              height: 10,
              borderRadius: 5,
            }}
          />
        </Stack>
      </CardContent>
    </Card>
  );
};

export default AIUsageCard;
