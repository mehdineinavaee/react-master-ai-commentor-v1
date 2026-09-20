import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { AddRounded, KeyRounded, SaveRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const keywords = ["قیمت", "خرید", "سفارش", "اطلاعات", "مشاوره"];

const AutomationKeywords = () => {
  return (
    <Box>
      <PageHeader
        title="کلمات کلیدی"
        description="مدیریت کلمات فعال‌کننده اتوماسیون"
        icon={KeyRounded}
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
                کلمات فعال
              </Typography>

              <Typography variant="body2" color="text.secondary">
                با شناسایی این کلمات، عملیات مربوطه اجرا می‌شود.
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 1,
              }}
            >
              {keywords.map((keyword) => (
                <Chip key={keyword} label={keyword} onDelete={() => {}} />
              ))}
            </Box>

            <Divider />

            <Stack
              direction={{
                xs: "column",
                sm: "row",
              }}
              spacing={1.5}
            >
              <TextField fullWidth label="کلمه جدید" />

              <Button variant="contained" startIcon={<AddRounded />}>
                افزودن
              </Button>
            </Stack>

            <Button
              variant="contained"
              startIcon={<SaveRounded />}
              sx={{ alignSelf: "flex-start" }}
            >
              ذخیره تغییرات
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AutomationKeywords;
