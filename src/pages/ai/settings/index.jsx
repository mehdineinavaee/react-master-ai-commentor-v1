import { useState } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Select,
  Slider,
  Stack,
  Switch,
  Typography,
} from "@mui/material";

import { SettingsRounded, SaveRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const AISettings = () => {
  const [enabled, setEnabled] = useState(true);

  return (
    <Box>
      <PageHeader
        title="تنظیمات AI"
        description="تنظیم مدل و رفتار هوش مصنوعی"
        icon={SettingsRounded}
      />

      <Card
        sx={{
          maxWidth: 900,
          borderRadius: 4,
          border: 1,
          borderColor: "divider",
        }}
      >
        <CardContent sx={{ p: { xs: 2, md: 4 } }}>
          <Stack spacing={3}>
            <Box>
              <Typography variant="h6" fontWeight={700}>
                مدل هوش مصنوعی
              </Typography>

              <Typography variant="body2" color="text.secondary">
                مدل مورد استفاده برای پردازش درخواست‌ها را انتخاب کنید.
              </Typography>
            </Box>

            <FormControl fullWidth>
              <InputLabel>مدل</InputLabel>

              <Select defaultValue="gpt" label="مدل">
                <MenuItem value="gpt">GPT</MenuItem>

                <MenuItem value="gemini">Gemini</MenuItem>

                <MenuItem value="claude">Claude</MenuItem>
              </Select>
            </FormControl>

            <Box>
              <Typography fontWeight={600}>میزان خلاقیت</Typography>

              <Slider
                defaultValue={60}
                valueLabelDisplay="auto"
                min={0}
                max={100}
              />
            </Box>

            <Box
              sx={{
                p: 2,
                borderRadius: 3,
                bgcolor: "background.default",
              }}
            >
              <FormControlLabel
                control={
                  <Switch
                    checked={enabled}
                    onChange={(e) => setEnabled(e.target.checked)}
                  />
                }
                label="فعال بودن هوش مصنوعی"
              />
            </Box>

            <Button
              variant="contained"
              startIcon={<SaveRounded />}
              sx={{ alignSelf: "flex-start" }}
            >
              ذخیره تنظیمات
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AISettings;
