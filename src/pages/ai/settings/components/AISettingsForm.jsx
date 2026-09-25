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
  Slider,
  Stack,
  Switch,
  Typography,
} from "@mui/material";
import { SaveRounded } from "@mui/icons-material";

const AISettingsForm = ({ settings, saving, onChange, onSave }) => {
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
              مدل هوش مصنوعی
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              مدل مورد استفاده برای پردازش درخواست‌ها را انتخاب کنید.
            </Typography>
          </Box>

          <Divider />

          <FormControl fullWidth>
            <InputLabel id="ai-model-label">مدل</InputLabel>

            <Select
              labelId="ai-model-label"
              value={settings.model}
              label="مدل"
              onChange={(event) => onChange("model", event.target.value)}
              sx={{
                direction: "ltr",
                textAlign: "left",
              }}
            >
              <MenuItem value="gpt">GPT</MenuItem>
              <MenuItem value="gemini">Gemini</MenuItem>
              <MenuItem value="claude">Claude</MenuItem>
            </Select>
          </FormControl>

          <Box>
            <Stack
              direction="row"
              sx={{
                mb: 0.5,
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography fontWeight={600}>میزان خلاقیت</Typography>

              <Typography variant="body2" color="primary" fontWeight={700}>
                {settings.creativity}%
              </Typography>
            </Stack>

            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              میزان تنوع و خلاقیت پاسخ‌های تولیدشده توسط AI.
            </Typography>

            <Slider
              value={settings.creativity}
              onChange={(_, value) => onChange("creativity", value)}
              valueLabelDisplay="auto"
              min={0}
              max={100}
              step={1}
            />
          </Box>

          <Box
            sx={{
              p: 2,
              borderRadius: 2.5,
              bgcolor: "action.hover",
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <Stack
              direction="row"
              sx={{
                alignItems: "center",
                justifyContent: "space-between",
              }}
              spacing={2}
            >
              <Box>
                <Typography fontWeight={600}>فعال بودن هوش مصنوعی</Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.5 }}
                >
                  فعال یا غیرفعال کردن قابلیت‌های هوشمند سیستم
                </Typography>
              </Box>

              <Switch
                checked={settings.enabled}
                onChange={(event) => onChange("enabled", event.target.checked)}
              />
            </Stack>
          </Box>

          <Divider />

          <Button
            variant="contained"
            size="large"
            startIcon={<SaveRounded />}
            disabled={saving}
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
            {saving ? "در حال ذخیره..." : "ذخیره تنظیمات"}
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default AISettingsForm;
