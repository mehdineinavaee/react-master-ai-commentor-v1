import { useState } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  FormControlLabel,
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
          borderRadius: 4,
          border: 1,
          borderColor: "divider",
        }}
      >
        <CardContent sx={{ p: { xs: 2, md: 4 } }}>
          <Stack spacing={3}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                p: 2,
                borderRadius: 3,
                bgcolor: "background.default",
              }}
            >
              <Box>
                <Typography fontWeight={700}>پاسخ خودکار</Typography>

                <Typography variant="body2" color="text.secondary">
                  فعال‌سازی پاسخ خودکار دایرکت
                </Typography>
              </Box>

              <Switch
                checked={active}
                onChange={(e) => setActive(e.target.checked)}
              />
            </Box>

            <TextField
              label="کلمات فعال‌کننده"
              placeholder="سلام، قیمت، خرید"
              fullWidth
            />

            <TextField
              label="متن پاسخ"
              multiline
              minRows={5}
              fullWidth
              placeholder="متن پاسخ خودکار را وارد کنید..."
            />

            <Button
              variant="contained"
              startIcon={<SaveRounded />}
              sx={{ alignSelf: "flex-start" }}
            >
              ذخیره تنظیمات
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AutomationDirect;
