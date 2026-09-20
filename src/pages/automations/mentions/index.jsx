import {
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";

import { AlternateEmailRounded, SaveRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const AutomationMentions = () => {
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
              }}
            >
              <Box>
                <Typography fontWeight={700}>فعال‌سازی منشن</Typography>

                <Typography variant="body2" color="text.secondary">
                  هنگام منشن شدن، پاسخ خودکار ارسال شود
                </Typography>
              </Box>

              <Switch defaultChecked />
            </Box>

            <TextField label="متن پاسخ" multiline minRows={4} fullWidth />

            <Button
              variant="contained"
              startIcon={<SaveRounded />}
              sx={{ alignSelf: "flex-start" }}
            >
              ذخیره
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AutomationMentions;
