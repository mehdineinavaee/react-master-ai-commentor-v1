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
  Switch,
  TextField,
  Typography,
} from "@mui/material";

import {
  AutoAwesomeRounded,
  CheckCircleRounded,
  MoreHorizRounded,
  PersonRounded,
  SaveRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import MobilePreview from "../../../components/MobilePreview";

const STORAGE_KEY = "ai-settings";

const defaultSettings = {
  model: "default",
  maxResponseLength: 500,
  enabled: true,
};

const modelNames = {
  default: "مدل پیش‌فرض",
  advanced: "مدل پیشرفته",
};

const getResponseText = (settings) => {
  if (!settings.enabled) {
    return "پاسخ‌گویی هوشمند در حال حاضر غیرفعال است.";
  }

  if (settings.model === "advanced") {
    return "سلام 👋\nپیام شما دریافت شد. این پاسخ توسط مدل پیشرفته هوش مصنوعی تولید شده است و می‌تواند بر اساس متن پیام، پاسخ مناسب و دقیق‌تری ارائه دهد.";
  }

  return "سلام 👋\nپیام شما دریافت شد. این یک پاسخ نمونه از هوش مصنوعی است که بر اساس تنظیمات فعلی شما تولید شده است.";
};

export default function AISettings() {
  const [settings, setSettings] = useState(defaultSettings);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  useEffect(() => {
    try {
      const savedSettings = localStorage.getItem(STORAGE_KEY);

      if (savedSettings) {
        setSettings({
          ...defaultSettings,
          ...JSON.parse(savedSettings),
        });
      }
    } catch {
      setSettings(defaultSettings);
    }
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setSettings((prev) => ({
      ...prev,
      [name]: name === "maxResponseLength" ? Number(value) : value,
    }));
  };

  const handleEnabledChange = (event) => {
    setSettings((prev) => ({
      ...prev,
      enabled: event.target.checked,
    }));
  };

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));

      setSnackbar({
        open: true,
        message: "تنظیمات هوش مصنوعی با موفقیت ذخیره شد.",
        severity: "success",
      });
    } catch {
      setSnackbar({
        open: true,
        message: "ذخیره تنظیمات انجام نشد.",
        severity: "error",
      });
    }
  };

  const handleCloseSnackbar = (_, reason) => {
    if (reason === "clickaway") {
      return;
    }

    setSnackbar((prev) => ({
      ...prev,
      open: false,
    }));
  };

  const responseText = getResponseText(settings);

  return (
    <Box>
      <PageHeader
        title="تنظیمات هوش مصنوعی"
        description="مدیریت مدل و رفتار هوش مصنوعی"
        icon={AutoAwesomeRounded}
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
            borderRadius: 3,
            border: "1px solid",
            borderColor: "divider",
            boxShadow: "none",
            overflow: "hidden",
          }}
        >
          <CardContent sx={{ p: { xs: 2.5, sm: 3, md: 4 } }}>
            <Stack spacing={3}>
              <Stack
                direction="row"
                spacing={2}
                sx={{ alignItems: "flex-start" }}
              >
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    flexShrink: 0,
                    borderRadius: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor: "action.hover",
                    color: "primary.main",
                  }}
                >
                  <AutoAwesomeRounded />
                </Box>

                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="h6" fontWeight={700}>
                    تنظیمات AI
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      mt: 0.5,
                      lineHeight: 1.8,
                    }}
                  >
                    تنظیم مدل مورد استفاده برای پاسخ‌گویی هوشمند.
                  </Typography>
                </Box>
              </Stack>

              <Divider />

              <FormControl fullWidth>
                <InputLabel id="ai-model-label">مدل هوش مصنوعی</InputLabel>

                <Select
                  labelId="ai-model-label"
                  name="model"
                  value={settings.model}
                  label="مدل هوش مصنوعی"
                  onChange={handleChange}
                >
                  <MenuItem value="default">مدل پیش‌فرض</MenuItem>
                  <MenuItem value="advanced">مدل پیشرفته</MenuItem>
                </Select>
              </FormControl>

              <TextField
                name="maxResponseLength"
                label="حداکثر طول پاسخ"
                type="number"
                value={settings.maxResponseLength}
                onChange={handleChange}
                fullWidth
                slotProps={{
                  htmlInput: {
                    min: 1,
                    max: 10000,
                    dir: "ltr",
                  },
                }}
                helperText="حداکثر تعداد کاراکتر پاسخ تولیدشده."
              />

              <Box
                sx={{
                  p: 2,
                  borderRadius: 2.5,
                  bgcolor: "action.hover",
                  border: "1px solid",
                  borderColor: "divider",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 2,
                }}
              >
                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="body1" fontWeight={600}>
                    فعال‌سازی پاسخ‌گویی هوشمند
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      mt: 0.5,
                      lineHeight: 1.7,
                    }}
                  >
                    در صورت فعال بودن، سیستم می‌تواند پاسخ‌های هوشمند تولید کند.
                  </Typography>
                </Box>

                <Switch
                  checked={settings.enabled}
                  onChange={handleEnabledChange}
                  color="primary"
                />
              </Box>

              <Divider />

              <Button
                variant="contained"
                size="large"
                startIcon={<SaveRounded />}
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
                ذخیره تنظیمات
              </Button>
            </Stack>
          </CardContent>
        </Card>

        {/* Live AI Preview */}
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
          <MobilePreview width={320} height={650}>
            {/* Header */}
            <Box
              dir="rtl"
              sx={{
                mx: 1,
                mt: 1,
                px: 1.25,
                py: 0.9,
                display: "flex",
                alignItems: "center",
                gap: 0.75,
                borderRadius: 2.5,
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                boxShadow: "none",
              }}
            >
              <Box
                sx={{
                  width: 30,
                  height: 30,
                  flexShrink: 0,
                  borderRadius: "50%",
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <AutoAwesomeRounded sx={{ fontSize: 16 }} />
              </Box>

              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography
                  sx={{
                    fontSize: 11,
                    fontWeight: 700,
                    lineHeight: 1.4,
                  }}
                >
                  دستیار هوشمند
                </Typography>

                <Typography
                  sx={{
                    fontSize: 9,
                    color: "text.secondary",
                    lineHeight: 1.4,
                  }}
                >
                  {settings.enabled ? "فعال و آماده پاسخ‌گویی" : "غیرفعال"}
                </Typography>
              </Box>

              <MoreHorizRounded
                sx={{
                  fontSize: 17,
                  color: "text.secondary",
                }}
              />
            </Box>

            {/* Status */}
            <Box
              dir="rtl"
              sx={{
                px: 1.5,
                pt: 1.25,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.75,
                }}
              >
                <Chip
                  label={modelNames[settings.model]}
                  size="small"
                  sx={{
                    height: 21,
                    borderRadius: 1.5,
                    fontSize: 8,
                    fontWeight: 600,
                    "& .MuiChip-label": {
                      px: 0.8,
                    },
                  }}
                />

                <Chip
                  label={`حداکثر ${settings.maxResponseLength} کاراکتر`}
                  size="small"
                  variant="outlined"
                  sx={{
                    height: 21,
                    borderRadius: 1.5,
                    fontSize: 8,
                    "& .MuiChip-label": {
                      px: 0.8,
                    },
                  }}
                />
              </Box>
            </Box>

            {/* Chat */}
            <Box
              dir="rtl"
              sx={{
                flex: 1,
                minHeight: 0,
                px: 1.25,
                pt: 2,
                overflow: "hidden",
              }}
            >
              <Stack spacing={1.5}>
                {/* User message */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "flex-start",
                  }}
                >
                  <Box
                    sx={{
                      maxWidth: "82%",
                      px: 1.25,
                      py: 1,
                      borderRadius: "12px 12px 3px 12px",
                      bgcolor: "primary.main",
                      color: "primary.contrastText",
                    }}
                  >
                    <Stack
                      direction="row"
                      spacing={0.75}
                      sx={{
                        alignItems: "center",
                        mb: 0.5,
                      }}
                    >
                      <PersonRounded sx={{ fontSize: 12 }} />

                      <Typography
                        sx={{
                          fontSize: 8,
                          fontWeight: 700,
                        }}
                      >
                        کاربر
                      </Typography>
                    </Stack>

                    <Typography
                      sx={{
                        fontSize: 9,
                        lineHeight: 1.8,
                      }}
                    >
                      سلام، می‌توانید درباره خدمات شما توضیح بدهید؟
                    </Typography>
                  </Box>
                </Box>

                {/* AI message */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                  }}
                >
                  <Box
                    sx={{
                      maxWidth: "88%",
                      px: 1.25,
                      py: 1,
                      borderRadius: "12px 12px 12px 3px",
                      bgcolor: settings.enabled
                        ? "background.paper"
                        : "action.hover",
                      border: "1px solid",
                      borderColor: "divider",
                    }}
                  >
                    <Stack
                      direction="row"
                      spacing={0.75}
                      sx={{
                        alignItems: "center",
                        mb: 0.5,
                      }}
                    >
                      <AutoAwesomeRounded
                        sx={{
                          fontSize: 12,
                          color: settings.enabled
                            ? "primary.main"
                            : "text.disabled",
                        }}
                      />

                      <Typography
                        sx={{
                          fontSize: 8,
                          fontWeight: 700,
                          color: settings.enabled
                            ? "text.primary"
                            : "text.disabled",
                        }}
                      >
                        هوش مصنوعی
                      </Typography>
                    </Stack>

                    <Typography
                      sx={{
                        fontSize: 9,
                        lineHeight: 1.85,
                        whiteSpace: "pre-line",
                        color: settings.enabled
                          ? "text.primary"
                          : "text.secondary",
                      }}
                    >
                      {responseText}
                    </Typography>
                  </Box>
                </Box>
              </Stack>
            </Box>

            {/* Status footer */}
            <Box
              dir="rtl"
              sx={{
                mx: 1.25,
                mb: 1,
                px: 1.25,
                py: 0.9,
                borderRadius: 2,
                bgcolor: "action.hover",
                display: "flex",
                alignItems: "center",
                gap: 0.75,
              }}
            >
              <CheckCircleRounded
                sx={{
                  fontSize: 14,
                  color: settings.enabled ? "success.main" : "text.disabled",
                }}
              />

              <Typography
                sx={{
                  flex: 1,
                  fontSize: 8,
                  color: settings.enabled ? "success.main" : "text.secondary",
                }}
              >
                {settings.enabled
                  ? "پاسخ‌گویی هوشمند فعال است"
                  : "پاسخ‌گویی هوشمند غیرفعال است"}
              </Typography>
            </Box>
          </MobilePreview>
        </Box>
      </Box>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3500}
        onClose={handleCloseSnackbar}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
