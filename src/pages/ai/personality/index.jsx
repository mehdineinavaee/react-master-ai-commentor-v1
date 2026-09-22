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
  Typography,
} from "@mui/material";

import {
  PsychologyRounded,
  SaveRounded,
  SmartToyRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import MobilePreview from "../../../components/MobilePreview";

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

const toneDescriptions = {
  friendly: "صمیمی، گرم و دوستانه",
  formal: "رسمی، مؤدبانه و ساختارمند",
  professional: "حرفه‌ای، دقیق و قابل اعتماد",
  short: "کوتاه، مستقیم و بدون توضیحات اضافه",
};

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

  const selectedTone =
    tones.find((tone) => tone.value === personality.tone) || tones[0];

  return (
    <Box>
      <PageHeader
        title="شخصیت AI"
        description="نحوه صحبت کردن و رفتار هوش مصنوعی را مشخص کنید"
        icon={PsychologyRounded}
      />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(0, 850px) 340px",
          },
          gap: {
            xs: 3,
            lg: 5,
          },
          alignItems: "start",
        }}
      >
        {/* Form */}
        <Card
          sx={{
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
                  sx={{
                    flexWrap: "wrap",
                  }}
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

        {/* Mobile Preview */}
        <Box
          sx={{
            position: {
              xs: "relative",
              lg: "sticky",
            },
            top: {
              lg: 24,
            },
            display: "flex",
            justifyContent: "center",
            order: {
              xs: -1,
              lg: 0,
            },
          }}
        >
          <MobilePreview>
            <Box
              sx={{
                height: "100%",
                bgcolor: "background.default",
                direction: "ltr",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Header */}
              <Box
                sx={{
                  px: 1.5,
                  py: 1.25,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  borderBottom: "1px solid",
                  borderColor: "divider",
                  bgcolor: "background.paper",
                }}
              >
                <Box
                  sx={{
                    width: 34,
                    height: 34,
                    borderRadius: "50%",
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <SmartToyRounded sx={{ fontSize: 20 }} />
                </Box>

                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    sx={{
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    دستیار هوش مصنوعی
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: 10,
                      color: "text.secondary",
                    }}
                  >
                    آنلاین
                  </Typography>
                </Box>
              </Box>

              {/* Conversation */}
              <Box
                sx={{
                  flex: 1,
                  px: 1.5,
                  py: 2,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  gap: 1.25,
                  overflow: "hidden",
                }}
              >
                <Box
                  sx={{
                    alignSelf: "flex-start",
                    maxWidth: "82%",
                    px: 1.5,
                    py: 1.1,
                    borderRadius: "14px 14px 14px 4px",
                    bgcolor: "action.selected",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 11,
                      lineHeight: 1.8,
                    }}
                  >
                    سلام، میشه درباره محصولتون راهنمایی کنید؟
                  </Typography>
                </Box>

                <Box
                  sx={{
                    alignSelf: "flex-end",
                    maxWidth: "88%",
                    px: 1.5,
                    py: 1.2,
                    borderRadius: "14px 14px 4px 14px",
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 11,
                      lineHeight: 1.9,
                      whiteSpace: "pre-line",
                    }}
                  >
                    {personality.instructions ||
                      `سلام 👋\nحتماً، با کمال میل راهنماییتون می‌کنم.\nلطفاً سوالتون رو بفرمایید ❤️`}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    mt: 0.5,
                    alignSelf: "center",
                    px: 1.25,
                    py: 0.75,
                    borderRadius: 2,
                    bgcolor: "action.hover",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 9,
                      color: "text.secondary",
                    }}
                  >
                    لحن: {selectedTone.label}
                  </Typography>
                </Box>
              </Box>

              {/* Personality Info */}
              <Box
                sx={{
                  mx: 1.5,
                  mb: 1.5,
                  p: 1.25,
                  borderRadius: 2,
                  border: "1px solid",
                  borderColor: "divider",
                  bgcolor: "background.paper",
                }}
              >
                <Typography
                  sx={{
                    fontSize: 10,
                    fontWeight: 700,
                  }}
                >
                  سبک پاسخ‌گویی
                </Typography>

                <Typography
                  sx={{
                    mt: 0.5,
                    fontSize: 10,
                    lineHeight: 1.7,
                    color: "text.secondary",
                  }}
                >
                  {toneDescriptions[personality.tone]}
                </Typography>
              </Box>

              {/* Input */}
              <Box
                sx={{
                  px: 1.25,
                  pb: 1.5,
                }}
              >
                <Box
                  sx={{
                    minHeight: 38,
                    px: 1.5,
                    borderRadius: 5,
                    border: "1px solid",
                    borderColor: "divider",
                    display: "flex",
                    alignItems: "center",
                    bgcolor: "background.paper",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 10,
                      color: "text.disabled",
                    }}
                  >
                    پیام خود را بنویسید...
                  </Typography>
                </Box>
              </Box>
            </Box>
          </MobilePreview>
        </Box>
      </Box>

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
