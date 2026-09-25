import {
  Box,
  Card,
  CardContent,
  Divider,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";

const WeeklyActivity = ({ weeklyActivity }) => {
  const maxActivity = Math.max(...weeklyActivity.map((item) => item.value), 1);

  const totalActivity = weeklyActivity.reduce(
    (total, item) => total + item.value,
    0,
  );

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
      <CardContent
        sx={{
          p: { xs: 2.5, sm: 3, md: 4 },
        }}
      >
        <Stack spacing={3}>
          <Box
            sx={{
              display: "flex",
              alignItems: {
                xs: "flex-start",
                sm: "center",
              },
              justifyContent: "space-between",
              flexDirection: {
                xs: "column",
                sm: "row",
              },
              gap: 1.5,
            }}
          >
            <Box>
              <Typography variant="h6" fontWeight={700}>
                فعالیت هفتگی
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.5 }}
              >
                میزان فعالیت سیستم در طول هفته
              </Typography>
            </Box>

            <Box
              sx={{
                px: 1.5,
                py: 0.75,
                borderRadius: 1.5,
                bgcolor: "action.hover",
              }}
            >
              <Typography variant="body2" fontWeight={700}>
                مجموع: {totalActivity.toLocaleString("fa-IR")}
              </Typography>
            </Box>
          </Box>

          <Divider />

          <Box
            sx={{
              height: 320,
              display: "flex",
              alignItems: "stretch",
              gap: { xs: 1, sm: 2 },
              pt: 2,
            }}
          >
            {weeklyActivity.map((item) => {
              const height = (item.value / maxActivity) * 100;

              return (
                <Box
                  key={item.day}
                  sx={{
                    flex: 1,
                    minWidth: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "flex-end",
                  }}
                >
                  <Typography
                    variant="caption"
                    fontWeight={600}
                    sx={{
                      mb: 1,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.value.toLocaleString("fa-IR")}
                  </Typography>

                  <Box
                    sx={{
                      width: "100%",
                      maxWidth: 48,
                      flex: 1,
                      display: "flex",
                      alignItems: "flex-end",
                      bgcolor: "action.hover",
                      borderRadius: 2,
                      overflow: "hidden",
                    }}
                  >
                    <Tooltip
                      title={`${item.day}: ${item.value.toLocaleString(
                        "fa-IR",
                      )}`}
                    >
                      <Box
                        sx={{
                          width: "100%",
                          height: `${height}%`,
                          minHeight: item.value > 0 ? 6 : 0,
                          bgcolor: "primary.main",
                          borderRadius: 2,
                          transition: "height 0.3s ease",
                          cursor: "default",
                          "&:hover": {
                            opacity: 0.85,
                          },
                        }}
                      />
                    </Tooltip>
                  </Box>

                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{
                      mt: 1.25,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.day}
                  </Typography>
                </Box>
              );
            })}
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default WeeklyActivity;
