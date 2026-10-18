import {
  Box,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";

const AIUsage = ({
  used = 0,
  limit = null,
  remaining = null,
  percentage = 0,
  loading = false,
}) => {
  const label =
    limit !== null
      ? `${used.toLocaleString()} از ${limit.toLocaleString()}`
      : `${used.toLocaleString()} درخواست`;

  const description =
    limit !== null
      ? `${remaining.toLocaleString()} درخواست باقی مانده`
      : "مصرف درخواست‌های هوش مصنوعی";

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
                مصرف AI
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.5 }}
              >
                {description}
              </Typography>
            </Box>

            <Chip
              label={loading ? "در حال دریافت..." : label}
              color="primary"
              sx={{
                borderRadius: 1.5,
                fontWeight: 600,
              }}
            />
          </Box>

          <LinearProgress
            variant="determinate"
            value={loading ? 0 : percentage}
            sx={{
              height: 9,
              borderRadius: 5,
            }}
          />

          {!loading && limit !== null && (
            <Typography variant="caption" color="text.secondary">
              {percentage}% از اعتبار ماهانه مصرف شده است.
            </Typography>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
};

export default AIUsage;
