import { useEffect, useState } from "react";

import {
  Alert,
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
  Snackbar,
  Stack,
  TextField,
} from "@mui/material";

import { PsychologyRounded, SaveRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const STORAGE_KEY = "ai-personality";

const defaultPersonality = {
  tone: "friendly",
  instructions: "",
};

const tones = [
  {
    value: "friendly",
    label: "دوستانه",
  },
  {
    value: "formal",
    label: "رسمی",
  },
  {
    value: "professional",
    label: "حرفه‌ای",
  },
  {
    value: "short",
    label: "کوتاه و مستقیم",
  },
];

const personalityTags = ["محترمانه", "حرفه‌ای", "کوتاه"];

const AIPersonality = () => {
  const [personality, setPersonality] = useState(defaultPersonality);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const storedPersonality = localStorage.getItem(STORAGE_KEY);

      if (storedPersonality) {
        const parsedPersonality = JSON.parse(storedPersonality);

        setPersonality({
          ...defaultPersonality,
          ...parsedPersonality,
        });
      }
    } catch (error) {
      console.error("خطا در خواندن شخصیت AI:", error);
    }
  }, []);

  const handleChange = (key, value) => {
    setPersonality((prev) => ({
      ...prev,
      [key]: value,
    }));

    setSaved(false);
  };

  const handleSave = () => {
    setSaving(true);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(personality));

      setSaved(true);
    } catch (error) {
      console.error("خطا در ذخیره شخصیت AI:", error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box>
      <PageHeader
        title="شخصیت AI"
        description="نحوه صحبت کردن و رفتار هوش مصنوعی را مشخص کنید"
        icon={PsychologyRounded}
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
        <CardContent sx={{ p: { xs: 2.5, sm: 3, md: 4 } }}>
          <Stack spacing={3}>
            <Box>
              <Box
                component="h2"
                sx={{
                  m: 0,
                  fontSize: "1.25rem",
                  fontWeight: 700,
                }}
              >
                نحوه پاسخ‌گویی
              </Box>

              <Box
                component="p"
                sx={{
                  m: 0,
                  mt: 0.5,
                  color: "text.secondary",
                  fontSize: "0.875rem",
                }}
              >
                لحن و دستورالعمل‌های رفتاری هوش مصنوعی را مشخص کنید.
              </Box>
            </Box>

            <Divider />

            <FormControl fullWidth>
              <InputLabel id="ai-tone-label">لحن پاسخ</InputLabel>

              <Select
                labelId="ai-tone-label"
                value={personality.tone}
                label="لحن پاسخ"
                onChange={(event) => handleChange("tone", event.target.value)}
              >
                {tones.map((tone) => (
                  <MenuItem key={tone.value} value={tone.value}>
                    {tone.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              label="دستورالعمل شخصیت"
              value={personality.instructions}
              onChange={(event) =>
                handleChange("instructions", event.target.value)
              }
              multiline
              minRows={6}
              fullWidth
              placeholder="مثلاً همیشه محترمانه، کوتاه و دقیق پاسخ بده..."
              helperText="دستورالعمل‌هایی که AI باید هنگام تولید پاسخ رعایت کند."
            />

            <Box>
              <Box
                sx={{
                  mb: 1.25,
                  fontSize: "0.875rem",
                  fontWeight: 600,
                }}
              >
                ویژگی‌های پیشنهادی
              </Box>

              <Stack
                direction="row"
                spacing={1}
                sx={{ flexWrap: "wrap" }}
                useFlexGap
              >
                {personalityTags.map((tag) => (
                  <Chip
                    key={tag}
                    label={tag}
                    variant="outlined"
                    sx={{
                      borderRadius: 1.5,
                      fontWeight: 500,
                    }}
                  />
                ))}
              </Stack>
            </Box>

            <Divider />

            <Button
              variant="contained"
              size="large"
              startIcon={<SaveRounded />}
              disabled={saving}
              onClick={handleSave}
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
              {saving ? "در حال ذخیره..." : "ذخیره شخصیت"}
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Snackbar
        open={saved}
        autoHideDuration={3000}
        onClose={() => setSaved(false)}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
      >
        <Alert
          onClose={() => setSaved(false)}
          severity="success"
          variant="filled"
          sx={{ width: "100%" }}
        >
          شخصیت AI با موفقیت ذخیره شد.
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default AIPersonality;
