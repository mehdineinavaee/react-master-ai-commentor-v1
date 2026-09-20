import { useState } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";

import {
  AutoAwesomeRounded,
  ArrowBackRounded,
  SaveRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const AutomationCreate = () => {
  const [enabled, setEnabled] = useState(true);

  return (
    <Box>
      <PageHeader
        title="ایجاد اتوماسیون"
        description="یک فرآیند خودکار جدید ایجاد کنید"
        icon={AutoAwesomeRounded}
      />

      <Card
        sx={{
          maxWidth: 900,
          borderRadius: 4,
          border: 1,
          borderColor: "divider",
        }}
      >
        <CardContent
          sx={{
            p: {
              xs: 2,
              md: 4,
            },
          }}
        >
          <Stack spacing={3}>
            <Typography variant="h6" fontWeight={700}>
              اطلاعات اصلی
            </Typography>

            <TextField
              fullWidth
              label="نام اتوماسیون"
              placeholder="مثلاً پاسخ خودکار به کامنت"
            />

            <TextField fullWidth multiline minRows={3} label="توضیحات" />

            <FormControl fullWidth>
              <InputLabel>نوع اتوماسیون</InputLabel>

              <Select label="نوع اتوماسیون" defaultValue="comment">
                <MenuItem value="comment">کامنت</MenuItem>

                <MenuItem value="direct">دایرکت</MenuItem>

                <MenuItem value="story">استوری</MenuItem>

                <MenuItem value="mention">منشن</MenuItem>

                <MenuItem value="keyword">کلمه کلیدی</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>اکانت اینستاگرام</InputLabel>

              <Select label="اکانت اینستاگرام" defaultValue="1">
                <MenuItem value="1">@my_business</MenuItem>

                <MenuItem value="2">@my_shop</MenuItem>
              </Select>
            </FormControl>

            <Box
              sx={{
                p: 2,
                borderRadius: 3,
                bgcolor: "background.default",
                border: 1,
                borderColor: "divider",
              }}
            >
              <FormControlLabel
                control={
                  <Switch
                    checked={enabled}
                    onChange={(e) => setEnabled(e.target.checked)}
                  />
                }
                label="فعال‌سازی اتوماسیون"
              />
            </Box>

            <Box
              sx={{
                display: "flex",
                gap: 1.5,
              }}
            >
              <Button variant="contained" startIcon={<SaveRounded />}>
                ذخیره اتوماسیون
              </Button>

              <Button variant="outlined" startIcon={<ArrowBackRounded />}>
                بازگشت
              </Button>
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AutomationCreate;
