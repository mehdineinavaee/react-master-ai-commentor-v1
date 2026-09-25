import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { SaveRounded, ScheduleRounded } from "@mui/icons-material";

const GeneralSettingsForm = ({ settings, onChange, onSave }) => {
  return (
    <Card
      sx={{
        width: "100%",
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
              تنظیمات اصلی
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              اطلاعات پایه و تنظیمات پیش‌فرض سامانه را مدیریت کنید.
            </Typography>
          </Box>

          <Divider />

          <TextField
            name="systemName"
            label="نام سامانه"
            value={settings.systemName}
            onChange={onChange}
            fullWidth
          />

          <FormControl fullWidth>
            <InputLabel id="general-language-label">زبان پیش‌فرض</InputLabel>

            <Select
              labelId="general-language-label"
              name="language"
              value={settings.language}
              label="زبان پیش‌فرض"
              onChange={onChange}
              sx={{
                direction: "ltr",
                textAlign: "left",
              }}
            >
              <MenuItem value="fa">فارسی</MenuItem>
              <MenuItem value="en">English</MenuItem>
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel id="general-timezone-label">منطقه زمانی</InputLabel>

            <Select
              labelId="general-timezone-label"
              name="timezone"
              value={settings.timezone}
              label="منطقه زمانی"
              onChange={onChange}
              startAdornment={
                <ScheduleRounded
                  sx={{
                    mr: 1,
                    color: "text.secondary",
                  }}
                />
              }
              sx={{
                direction: "ltr",
                textAlign: "left",
              }}
            >
              <MenuItem value="Asia/Tehran">تهران</MenuItem>
              <MenuItem value="Asia/Baku">باکو</MenuItem>
              <MenuItem value="UTC">UTC</MenuItem>
            </Select>
          </FormControl>

          <Button
            variant="contained"
            size="large"
            startIcon={<SaveRounded />}
            onClick={onSave}
            sx={{
              alignSelf: "flex-start",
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
        </Stack>
      </CardContent>
    </Card>
  );
};

export default GeneralSettingsForm;
