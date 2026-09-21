import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Typography,
} from "@mui/material";

import { AddRounded, RuleRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const AutomationRules = () => {
  return (
    <Box>
      <PageHeader
        title="قوانین اتوماسیون"
        description="ساخت قوانین شرطی برای اجرای اتوماسیون"
        icon={RuleRounded}
        action={
          <Button
            variant="contained"
            size="large"
            startIcon={<AddRounded />}
            sx={{
              borderRadius: 2.5,
              px: 2.5,
              fontWeight: 600,
              boxShadow: "none",

              "&:hover": {
                boxShadow: "none",
              },
            }}
          >
            قانون جدید
          </Button>
        }
      />

      <Card
        sx={{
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
              md: 4,
            },
          }}
        >
          <Stack spacing={3}>
            <Box>
              <Typography variant="h6" fontWeight={700}>
                قوانین فعلی
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.75 }}
              >
                شرایط و اقدامات خودکار تعریف‌شده برای این اتوماسیون
              </Typography>
            </Box>

            <Divider />

            <Box
              sx={{
                p: {
                  xs: 2,
                  sm: 2.5,
                },
                borderRadius: 2.5,
                bgcolor: "action.hover",
                border: "1px solid",
                borderColor: "divider",
              }}
            >
              <Stack
                direction={{
                  xs: "column",
                  md: "row",
                }}
                spacing={2}
                sx={{
                  alignItems: {
                    xs: "stretch",
                    md: "center",
                  },
                }}
              >
                <FormControl fullWidth sx={{ minWidth: { md: 180 } }}>
                  <InputLabel id="rule-condition-label">اگر</InputLabel>

                  <Select
                    labelId="rule-condition-label"
                    defaultValue="keyword"
                    label="اگر"
                  >
                    <MenuItem value="keyword">کلمه کلیدی</MenuItem>

                    <MenuItem value="comment">کامنت</MenuItem>

                    <MenuItem value="message">پیام</MenuItem>
                  </Select>
                </FormControl>

                <Typography
                  sx={{
                    textAlign: {
                      xs: "right",
                      md: "center",
                    },
                    fontWeight: 600,
                    color: "text.secondary",
                  }}
                >
                  شامل
                </Typography>

                <FormControl fullWidth sx={{ minWidth: { md: 180 } }}>
                  <InputLabel id="rule-value-label">مقدار</InputLabel>

                  <Select
                    labelId="rule-value-label"
                    defaultValue="price"
                    label="مقدار"
                  >
                    <MenuItem value="price">قیمت</MenuItem>

                    <MenuItem value="buy">خرید</MenuItem>
                  </Select>
                </FormControl>

                <Typography
                  sx={{
                    textAlign: {
                      xs: "right",
                      md: "center",
                    },
                    fontWeight: 600,
                    color: "text.secondary",
                  }}
                >
                  آنگاه
                </Typography>

                <Chip
                  label="ارسال پاسخ خودکار"
                  color="primary"
                  sx={{
                    alignSelf: {
                      xs: "flex-start",
                      md: "center",
                    },
                    borderRadius: 1.5,
                    fontWeight: 600,
                  }}
                />
              </Stack>
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AutomationRules;
