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
  Switch,
  TextField,
  Typography,
} from "@mui/material";

import { SaveRounded, VisibilityRounded } from "@mui/icons-material";

const SmartLinkForm = ({ settings, saving, onChange, onSave }) => {
  return (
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

            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              اطلاعات و مقصد لینک هوشمند را مشخص کنید.
            </Typography>
          </Box>

          <Divider />

          <TextField
            fullWidth
            label="عنوان لینک"
            value={settings.title}
            onChange={(event) => onChange("title", event.target.value)}
            placeholder="لینک خرید محصول"
          />

          <TextField
            fullWidth
            label="آدرس مقصد"
            value={settings.url}
            onChange={(event) => onChange("url", event.target.value)}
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
              dir="ltr"
              labelId="smart-link-type-label"
              value={settings.type}
              label="نوع لینک"
              onChange={(event) => onChange("type", event.target.value)}
            >
              <MenuItem value="smart" dir="ltr">
                Smart Link
              </MenuItem>
              <MenuItem value="instagram" dir="ltr">
                Instagram
              </MenuItem>
              <MenuItem value="website" dir="ltr">
                Website
              </MenuItem>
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
                onChange={(event) => onChange("active", event.target.checked)}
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
  );
};

export default SmartLinkForm;
