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

import { ArrowBackRounded, SaveRounded } from "@mui/icons-material";

const AutomationForm = ({
  enabled,
  name,
  description,
  automationType,
  instagramAccount,
  onEnabledChange,
  onNameChange,
  onDescriptionChange,
  onAutomationTypeChange,
  onInstagramAccountChange,
  onSave,
  onBack,
}) => {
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

          <TextField
            fullWidth
            required
            label="نام اتوماسیون"
            placeholder="مثلاً پاسخ خودکار به کامنت"
            value={name}
            onChange={(event) => onNameChange(event.target.value)}
          />

          <TextField
            fullWidth
            multiline
            minRows={3}
            label="توضیحات"
            placeholder="توضیح کوتاهی درباره این اتوماسیون..."
            value={description}
            onChange={(event) => onDescriptionChange(event.target.value)}
          />

          <FormControl fullWidth>
            <InputLabel id="automation-type-label">نوع اتوماسیون</InputLabel>

            <Select
              labelId="automation-type-label"
              label="نوع اتوماسیون"
              value={automationType}
              onChange={(event) => onAutomationTypeChange(event.target.value)}
            >
              <MenuItem value="comment">کامنت</MenuItem>
              <MenuItem value="direct">دایرکت</MenuItem>
              <MenuItem value="story">استوری</MenuItem>
              <MenuItem value="mention">منشن</MenuItem>
              <MenuItem value="keyword">کلمه کلیدی</MenuItem>
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel id="instagram-account-label">
              اکانت اینستاگرام
            </InputLabel>

            <Select
              dir="ltr"
              labelId="instagram-account-label"
              label="اکانت اینستاگرام"
              value={instagramAccount}
              onChange={(event) => onInstagramAccountChange(event.target.value)}
            >
              <MenuItem value="1" dir="ltr">
                @my_business
              </MenuItem>
              <MenuItem value="2" dir="ltr">
                @my_shop
              </MenuItem>
            </Select>
          </FormControl>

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
                  onChange={(event) => onEnabledChange(event.target.checked)}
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
              onClick={onSave}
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
              onClick={onBack}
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
  );
};

export default AutomationForm;
