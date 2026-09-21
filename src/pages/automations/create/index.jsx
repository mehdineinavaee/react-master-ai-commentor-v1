import { useState } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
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
            {/* Header */}
            <Box>
              <Typography variant="h6" fontWeight={700}>
                اطلاعات اصلی
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.75 }}
              >
                اطلاعات و تنظیمات اتوماسیون جدید را وارد کنید.
              </Typography>
            </Box>

            <Divider />

            {/* Name */}
            <TextField
              fullWidth
              required
              label="نام اتوماسیون"
              placeholder="مثلاً پاسخ خودکار به کامنت"
            />

            {/* Description */}
            <TextField
              fullWidth
              multiline
              minRows={3}
              label="توضیحات"
              placeholder="توضیح کوتاهی درباره این اتوماسیون..."
            />

            {/* Automation Type */}
            <FormControl fullWidth>
              <InputLabel id="automation-type-label">نوع اتوماسیون</InputLabel>

              <Select
                labelId="automation-type-label"
                label="نوع اتوماسیون"
                defaultValue="comment"
              >
                <MenuItem value="comment">کامنت</MenuItem>

                <MenuItem value="direct">دایرکت</MenuItem>

                <MenuItem value="story">استوری</MenuItem>

                <MenuItem value="mention">منشن</MenuItem>

                <MenuItem value="keyword">کلمه کلیدی</MenuItem>
              </Select>
            </FormControl>

            {/* Instagram Account */}
            <FormControl fullWidth>
              <InputLabel id="instagram-account-label">
                اکانت اینستاگرام
              </InputLabel>

              <Select
                labelId="instagram-account-label"
                label="اکانت اینستاگرام"
                defaultValue="1"
              >
                <MenuItem value="1">@my_business</MenuItem>

                <MenuItem value="2">@my_shop</MenuItem>
              </Select>
            </FormControl>

            {/* Status */}
            <Box
              sx={{
                px: 2,
                py: 1.5,
                borderRadius: 2.5,
                bgcolor: "action.hover",
                border: "1px solid",
                borderColor: "divider",
              }}
            >
              <FormControlLabel
                sx={{
                  m: 0,
                  width: "100%",
                  justifyContent: "space-between",
                }}
                labelPlacement="start"
                control={
                  <Switch
                    checked={enabled}
                    onChange={(event) => setEnabled(event.target.checked)}
                  />
                }
                label={
                  <Box>
                    <Typography variant="body2" fontWeight={600}>
                      فعال‌سازی اتوماسیون
                    </Typography>

                    <Typography variant="caption" color="text.secondary">
                      اتوماسیون پس از ذخیره فعال باشد
                    </Typography>
                  </Box>
                }
              />
            </Box>

            {/* Actions */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                pt: 1,
              }}
            >
              <Button
                variant="contained"
                size="large"
                startIcon={<SaveRounded />}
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
                ذخیره اتوماسیون
              </Button>

              <Button
                variant="outlined"
                size="large"
                startIcon={<ArrowBackRounded />}
                sx={{
                  borderRadius: 2.5,
                  px: 2.5,
                  fontWeight: 600,
                }}
              >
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
