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

import { AlternateEmailRounded, SaveRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const AutomationMentions = () => {
  const [active, setActive] = useState(true);

  return (
    <Box>
      <PageHeader
        title="مدیریت منشن‌ها"
        description="پاسخ خودکار به منشن‌های کاربران"
        icon={AlternateEmailRounded}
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
                تنظیمات منشن
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.75 }}
              >
                نحوه پاسخ خودکار به منشن‌های کاربران را تنظیم کنید.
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
                    فعال‌سازی منشن
                  </Typography>

                  <Typography variant="caption" color="text.secondary">
                    هنگام منشن شدن، پاسخ خودکار ارسال شود
                  </Typography>
                </Box>

                <Switch
                  checked={active}
                  onChange={(event) => setActive(event.target.checked)}
                />
              </Box>
            </Box>

            {/* Response */}
            <TextField
              label="متن پاسخ"
              multiline
              minRows={4}
              fullWidth
              placeholder="متن پاسخ خودکار به منشن را وارد کنید..."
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

export default AutomationMentions;
