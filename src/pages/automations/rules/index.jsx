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
          <Button variant="contained" startIcon={<AddRounded />}>
            قانون جدید
          </Button>
        }
      />

      <Card
        sx={{
          borderRadius: 4,
          border: 1,
          borderColor: "divider",
        }}
      >
        <CardContent>
          <Stack spacing={2}>
            <Typography variant="h6" fontWeight={700}>
              قوانین فعلی
            </Typography>

            <Divider />

            <Box
              sx={{
                p: 2,
                borderRadius: 3,
                bgcolor: "background.default",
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
                <FormControl sx={{ minWidth: 180 }}>
                  <InputLabel>اگر</InputLabel>

                  <Select defaultValue="keyword" label="اگر">
                    <MenuItem value="keyword">کلمه کلیدی</MenuItem>

                    <MenuItem value="comment">کامنت</MenuItem>

                    <MenuItem value="message">پیام</MenuItem>
                  </Select>
                </FormControl>

                <Typography>شامل</Typography>

                <FormControl sx={{ minWidth: 180 }}>
                  <InputLabel>مقدار</InputLabel>

                  <Select defaultValue="price" label="مقدار">
                    <MenuItem value="price">قیمت</MenuItem>

                    <MenuItem value="buy">خرید</MenuItem>
                  </Select>
                </FormControl>

                <Typography>آنگاه</Typography>

                <Chip label="ارسال پاسخ خودکار" color="primary" />
              </Stack>
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AutomationRules;
