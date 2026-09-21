import { useState } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";

import { MessageRounded, SaveRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const AutomationDirect = () => {
  const [active, setActive] = useState(true);

  return (
    <Box>
      <PageHeader
        title="اتوماسیون دایرکت"
        description="مدیریت پاسخ خودکار به پیام‌های دایرکت"
        icon={MessageRounded}
      />

      <Card
        sx={{
          maxWidth: 850,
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
                تنظیمات پاسخ خودکار
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.75 }}
              >
                کلمات فعال‌کننده و متن پاسخ خودکار دایرکت را تنظیم کنید.
              </Typography>
            </Box>

            <Divider />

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
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 2,
                }}
              >
                <Box>
                  <Typography variant="body2" fontWeight={700}>
                    پاسخ خودکار
                  </Typography>

                  <Typography variant="caption" color="text.secondary">
                    فعال‌سازی پاسخ خودکار دایرکت
                  </Typography>
                </Box>

                <Switch
                  checked={active}
                  onChange={(event) => setActive(event.target.checked)}
                />
              </Box>
            </Box>

            {/* Trigger Words */}
            <TextField
              label="کلمات فعال‌کننده"
              placeholder="سلام، قیمت، خرید"
              helperText="کلمات را با کاما از یکدیگر جدا کنید."
              fullWidth
            />

            {/* Response */}
            <TextField
              label="متن پاسخ"
              multiline
              minRows={5}
              fullWidth
              placeholder="متن پاسخ خودکار را وارد کنید..."
            />

            {/* Action */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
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
                ذخیره تنظیمات
              </Button>
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AutomationDirect;
