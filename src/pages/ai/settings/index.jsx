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
  Slider,
  Snackbar,
  Stack,
  Switch,
  Typography,
} from "@mui/material";

import {
  AutoAwesomeRounded,
  CheckCircleRounded,
  MoreHorizRounded,
  PersonRounded,
  SaveRounded,
  SettingsRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import MobilePreview from "../../../components/MobilePreview";

const STORAGE_KEY = "ai-settings";

const defaultSettings = {
  model: "gpt",
  creativity: 60,
  enabled: true,
};

const AISettings = () => {
  const [settings, setSettings] = useState(defaultSettings);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const storedSettings = localStorage.getItem(STORAGE_KEY);

      if (storedSettings) {
        const parsedSettings = JSON.parse(storedSettings);

        setSettings({
          ...defaultSettings,
          ...parsedSettings,
        });
      }
    } catch (error) {
      console.error("خطا در خواندن تنظیمات AI:", error);
    }
  }, []);

  const handleChange = (key, value) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));

    setSaved(false);
  };

  const handleSave = () => {
    setSaving(true);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
      setSaved(true);
    } catch (error) {
      console.error("خطا در ذخیره تنظیمات AI:", error);
    } finally {
      setSaving(false);
    }
  };

  const modelNames = {
    gpt: "GPT",
    gemini: "Gemini",
    claude: "Claude",
  };

  const getResponseText = () => {
    if (!settings.enabled) {
      return "هوش مصنوعی در حال حاضر غیرفعال است.";
    }

    if (settings.creativity >= 80) {
      return "حتماً! با کمال میل 😊\nبذار یک پاسخ خلاقانه و متفاوت برات آماده کنم.";
    }

    if (settings.creativity >= 40) {
      return "حتماً! خوشحال می‌شم کمکت کنم.\nدر ادامه می‌تونیم موضوع رو با هم بررسی کنیم.";
    }

    return "حتماً. اطلاعات مورد نیاز را بررسی می‌کنم و پاسخ مناسب را ارائه می‌دهم.";
  };

  return (
    <Box>
      <PageHeader
        title="تنظیمات AI"
        description="تنظیم مدل و رفتار هوش مصنوعی"
        icon={SettingsRounded}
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
        {/* Settings */}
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

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.5 }}
                >
                  مدل مورد استفاده برای پردازش درخواست‌ها را انتخاب کنید.
                </Typography>
              </Box>

              <Divider />

              {/* Model */}
              <FormControl fullWidth>
                <InputLabel id="ai-model-label">مدل</InputLabel>

                <Select
                  labelId="ai-model-label"
                  value={settings.model}
                  label="مدل"
                  onChange={(event) =>
                    handleChange("model", event.target.value)
                  }
                >
                  <MenuItem value="gpt">GPT</MenuItem>
                  <MenuItem value="gemini">Gemini</MenuItem>
                  <MenuItem value="claude">Claude</MenuItem>
                </Select>
              </FormControl>

              {/* Creativity */}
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

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 1 }}
                >
                  میزان تنوع و خلاقیت پاسخ‌های تولیدشده توسط AI.
                </Typography>

                <Slider
                  value={settings.creativity}
                  onChange={(_, value) => handleChange("creativity", value)}
                  valueLabelDisplay="auto"
                  min={0}
                  max={100}
                  step={1}
                />
              </Box>

              {/* Enabled */}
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
                    <Typography fontWeight={600}>
                      فعال بودن هوش مصنوعی
                    </Typography>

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
                    onChange={(event) =>
                      handleChange("enabled", event.target.checked)
                    }
                  />
                </Stack>
              </Box>

              <Divider />

              {/* Save */}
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
                {saving ? "در حال ذخیره..." : "ذخیره تنظیمات"}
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
            {/* Chat Header */}
            <Box
              dir="rtl"
              sx={{
                px: 1.5,
                py: 1,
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
                  width: 30,
                  height: 30,
                  flexShrink: 0,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                }}
              >
                <AutoAwesomeRounded sx={{ fontSize: 17 }} />
              </Box>

              <Box
                sx={{
                  flex: 1,
                  minWidth: 0,
                }}
              >
                <Typography
                  sx={{
                    fontSize: 10,
                    fontWeight: 700,
                    lineHeight: 1.4,
                  }}
                >
                  دستیار هوشمند
                </Typography>

                <Typography
                  sx={{
                    fontSize: 8,
                    color: settings.enabled ? "success.main" : "text.disabled",
                    lineHeight: 1.4,
                  }}
                >
                  {settings.enabled ? "آنلاین" : "غیرفعال"}
                </Typography>
              </Box>

              <MoreHorizRounded
                sx={{
                  fontSize: 18,
                  color: "text.secondary",
                }}
              />
            </Box>

            {/* Chat */}
            <Box
              dir="rtl"
              sx={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                px: 1.25,
                pt: 2,
                overflow: "hidden",
              }}
            >
              {/* Model */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  mb: 2,
                }}
              >
                <Chip
                  icon={<AutoAwesomeRounded sx={{ fontSize: 12 }} />}
                  label={modelNames[settings.model]}
                  size="small"
                  sx={{
                    height: 22,
                    borderRadius: 1.5,
                    fontSize: 8,
                    "& .MuiChip-label": {
                      px: 0.8,
                    },
                  }}
                />
              </Box>

              {/* User Message */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "flex-start",
                  mb: 1.5,
                }}
              >
                <Box
                  sx={{
                    maxWidth: "78%",
                    px: 1.25,
                    py: 1,
                    borderRadius: "12px 12px 12px 3px",
                    bgcolor: "action.hover",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 9,
                      lineHeight: 1.7,
                    }}
                  >
                    سلام، می‌تونی بهم کمک کنی؟
                  </Typography>
                </Box>
              </Box>

              {/* AI Message */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "flex-end",
                  mb: 1.5,
                }}
              >
                <Box
                  sx={{
                    maxWidth: "82%",
                    px: 1.25,
                    py: 1,
                    borderRadius: "12px 12px 3px 12px",
                    bgcolor: settings.enabled
                      ? "primary.main"
                      : "action.disabledBackground",
                    color: settings.enabled
                      ? "primary.contrastText"
                      : "text.disabled",
                    opacity: settings.enabled ? 1 : 0.8,
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 9,
                      lineHeight: 1.8,
                      whiteSpace: "pre-line",
                    }}
                  >
                    {getResponseText()}
                  </Typography>
                </Box>
              </Box>

              {/* Settings Info */}
              <Box
                sx={{
                  mt: "auto",
                  mb: 1,
                  p: 1.25,
                  borderRadius: 2,
                  bgcolor: "background.paper",
                  border: "1px solid",
                  borderColor: "divider",
                }}
              >
                <Stack spacing={0.8}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: 8,
                        color: "text.secondary",
                      }}
                    >
                      مدل
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: 8,
                        fontWeight: 700,
                      }}
                    >
                      {modelNames[settings.model]}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: 8,
                        color: "text.secondary",
                      }}
                    >
                      خلاقیت
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: 8,
                        fontWeight: 700,
                      }}
                    >
                      {settings.creativity}%
                    </Typography>
                  </Box>

                  <Divider />

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.5,
                    }}
                  >
                    <CheckCircleRounded
                      sx={{
                        fontSize: 12,
                        color: settings.enabled
                          ? "success.main"
                          : "text.disabled",
                      }}
                    />

                    <Typography
                      sx={{
                        fontSize: 8,
                        color: settings.enabled
                          ? "success.main"
                          : "text.disabled",
                      }}
                    >
                      {settings.enabled
                        ? "هوش مصنوعی فعال است"
                        : "هوش مصنوعی غیرفعال است"}
                    </Typography>
                  </Box>
                </Stack>
              </Box>

              {/* Input */}
              <Box
                sx={{
                  mb: 1,
                  px: 1.25,
                  py: 0.9,
                  borderRadius: 2,
                  border: "1px solid",
                  borderColor: "divider",
                  bgcolor: "background.paper",
                }}
              >
                <Typography
                  sx={{
                    fontSize: 8,
                    color: "text.disabled",
                  }}
                >
                  پیام خود را بنویسید...
                </Typography>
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
          تنظیمات AI با موفقیت ذخیره شد.
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default AISettings;
