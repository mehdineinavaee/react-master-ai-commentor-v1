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
  LinkRounded,
  SaveRounded,
  VisibilityRounded,
  OpenInNewRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import MobilePreview from "../../../components/MobilePreview";

const STORAGE_KEY = "smart-link";

const defaultSettings = {
  title: "",
  url: "",
  type: "smart",
  active: true,
};

const linkTypes = {
  smart: "Smart Link",
  instagram: "Instagram",
  website: "Website",
};

const SmartLinks = () => {
  const [settings, setSettings] = useState(defaultSettings);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const storedSettings = localStorage.getItem(STORAGE_KEY);

      if (storedSettings) {
        setSettings({
          ...defaultSettings,
          ...JSON.parse(storedSettings),
        });
      }
    } catch (error) {
      console.error("خطا در خواندن تنظیمات Smart Link:", error);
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
    if (!settings.title.trim() || !settings.url.trim()) {
      return;
    }

    setSaving(true);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
      setSaved(true);
    } catch (error) {
      console.error("خطا در ذخیره Smart Link:", error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box>
      <PageHeader
        title="Smart Link"
        description="ساخت لینک هوشمند برای هدایت کاربران"
        icon={LinkRounded}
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
            maxWidth: 950,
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
                  اطلاعات لینک
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.5 }}
                >
                  اطلاعات و مقصد لینک هوشمند را مشخص کنید.
                </Typography>
              </Box>

              <Divider />

              <TextField
                fullWidth
                label="عنوان لینک"
                value={settings.title}
                onChange={(event) => handleChange("title", event.target.value)}
                placeholder="لینک خرید محصول"
              />

              <TextField
                fullWidth
                label="آدرس مقصد"
                value={settings.url}
                onChange={(event) => handleChange("url", event.target.value)}
                placeholder="https://example.com"
                slotProps={{
                  htmlInput: {
                    dir: "ltr",
                  },
                }}
              />

              <FormControl fullWidth>
                <InputLabel id="smart-link-type-label">نوع لینک</InputLabel>

                <Select
                  labelId="smart-link-type-label"
                  value={settings.type}
                  label="نوع لینک"
                  onChange={(event) => handleChange("type", event.target.value)}
                >
                  <MenuItem value="smart">Smart Link</MenuItem>
                  <MenuItem value="instagram">Instagram</MenuItem>
                  <MenuItem value="website">Website</MenuItem>
                </Select>
              </FormControl>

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
                  spacing={2}
                  sx={{
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Box>
                    <Typography fontWeight={600}>وضعیت لینک</Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 0.5 }}
                    >
                      لینک برای کاربران فعال باشد
                    </Typography>
                  </Box>

                  <Switch
                    checked={settings.active}
                    onChange={(event) =>
                      handleChange("active", event.target.checked)
                    }
                  />
                </Stack>
              </Box>

              <Divider />

              <Stack
                direction={{
                  xs: "column",
                  sm: "row",
                }}
                spacing={1.5}
              >
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<SaveRounded />}
                  disabled={
                    saving || !settings.title.trim() || !settings.url.trim()
                  }
                  onClick={handleSave}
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
                  {saving ? "در حال ذخیره..." : "ذخیره لینک"}
                </Button>

                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<VisibilityRounded />}
                  disabled={!settings.url.trim()}
                  sx={{
                    borderRadius: 2.5,
                    px: 2.5,
                    fontWeight: 600,
                  }}
                >
                  پیش‌نمایش
                </Button>
              </Stack>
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
                  bgcolor: "background.paper",
                  borderBottom: "1px solid",
                  borderColor: "divider",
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
                  <LinkRounded sx={{ fontSize: 20 }} />
                </Box>

                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography
                    sx={{
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    لینک هوشمند
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: 10,
                      color: "text.secondary",
                    }}
                  >
                    {linkTypes[settings.type]}
                  </Typography>
                </Box>

                <Chip
                  label={settings.active ? "فعال" : "غیرفعال"}
                  size="small"
                  color={settings.active ? "success" : "default"}
                  variant={settings.active ? "filled" : "outlined"}
                  sx={{
                    height: 23,
                    borderRadius: 1.5,
                    fontSize: 9,
                    fontWeight: 600,
                  }}
                />
              </Box>

              {/* Link Content */}
              <Box
                sx={{
                  flex: 1,
                  px: 1.5,
                  py: 2,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    bgcolor: "background.paper",
                    border: "1px solid",
                    borderColor: "divider",
                    boxShadow: 1,
                    opacity: settings.active ? 1 : 0.6,
                  }}
                >
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      mx: "auto",
                      borderRadius: 2,
                      bgcolor: "primary.main",
                      color: "primary.contrastText",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <LinkRounded sx={{ fontSize: 25 }} />
                  </Box>

                  <Typography
                    sx={{
                      mt: 1.5,
                      textAlign: "center",
                      fontSize: 14,
                      fontWeight: 700,
                    }}
                  >
                    {settings.title || "عنوان لینک"}
                  </Typography>

                  <Typography
                    sx={{
                      mt: 0.75,
                      textAlign: "center",
                      fontSize: 9,
                      color: "text.secondary",
                    }}
                  >
                    برای مشاهده مقصد لینک کلیک کنید
                  </Typography>

                  <Box
                    sx={{
                      mt: 1.5,
                      px: 1.25,
                      py: 1,
                      borderRadius: 1.5,
                      bgcolor: "action.hover",
                    }}
                  >
                    <Typography
                      sx={{
                        direction: "ltr",
                        textAlign: "left",
                        fontSize: 9,
                        color: "text.secondary",
                        wordBreak: "break-all",
                        lineHeight: 1.6,
                      }}
                    >
                      {settings.url || "https://example.com"}
                    </Typography>
                  </Box>

                  <Button
                    fullWidth
                    variant="contained"
                    size="small"
                    endIcon={<OpenInNewRounded />}
                    disabled={!settings.active || !settings.url.trim()}
                    sx={{
                      mt: 1.5,
                      borderRadius: 2,
                      minHeight: 34,
                      fontSize: 10,
                      fontWeight: 700,
                      boxShadow: "none",

                      "&:hover": {
                        boxShadow: "none",
                      },
                    }}
                  >
                    باز کردن لینک
                  </Button>
                </Box>

                {!settings.active && (
                  <Typography
                    sx={{
                      mt: 1.5,
                      textAlign: "center",
                      fontSize: 10,
                      color: "text.secondary",
                    }}
                  >
                    این لینک غیرفعال است
                  </Typography>
                )}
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
          لینک با موفقیت ذخیره شد.
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default SmartLinks;
