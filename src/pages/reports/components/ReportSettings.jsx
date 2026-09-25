import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Grid,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { SaveRounded } from "@mui/icons-material";

const ReportSettings = ({
  stats,
  weeklyActivity,
  saved,
  onStatChange,
  onActivityChange,
  onSave,
}) => {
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
        <Stack spacing={3}>
          <Box>
            <Typography variant="h6" fontWeight={700}>
              تنظیم داده‌های گزارش
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              مقادیر آماری و فعالیت روزانه را تنظیم کنید.
            </Typography>
          </Box>

          <Divider />

          <Box>
            <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2 }}>
              آمار کلی
            </Typography>

            <Grid container spacing={2}>
              {stats.map((item) => (
                <Grid key={item.id} size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    type="number"
                    label={item.title}
                    value={item.value}
                    onChange={(event) =>
                      onStatChange(item.id, event.target.value)
                    }
                    slotProps={{
                      htmlInput: {
                        min: 0,
                      },
                    }}
                  />
                </Grid>
              ))}
            </Grid>
          </Box>

          <Box>
            <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2 }}>
              فعالیت هفتگی
            </Typography>

            <Grid container spacing={2}>
              {weeklyActivity.map((item) => (
                <Grid
                  key={item.day}
                  size={{
                    xs: 12,
                    sm: 6,
                    md: 4,
                    lg: 3,
                  }}
                >
                  <TextField
                    fullWidth
                    type="number"
                    label={item.day}
                    value={item.value}
                    onChange={(event) =>
                      onActivityChange(item.day, event.target.value)
                    }
                    slotProps={{
                      htmlInput: {
                        min: 0,
                      },
                    }}
                  />
                </Grid>
              ))}
            </Grid>
          </Box>

          <Divider />

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            sx={{
              alignItems: {
                xs: "stretch",
                sm: "center",
              },
            }}
          >
            <Button
              variant="contained"
              size="large"
              startIcon={<SaveRounded />}
              onClick={onSave}
              sx={{
                alignSelf: {
                  xs: "stretch",
                  sm: "flex-start",
                },
                borderRadius: 2.5,
                px: 2.5,
                fontWeight: 600,
                boxShadow: "none",
                "&:hover": {
                  boxShadow: "none",
                },
              }}
            >
              ذخیره گزارش
            </Button>

            {saved && (
              <Typography variant="body2" color="success.main" fontWeight={600}>
                اطلاعات با موفقیت ذخیره شد.
              </Typography>
            )}
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default ReportSettings;
