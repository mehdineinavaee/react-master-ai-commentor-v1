import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
} from "@mui/material";

import { PsychologyRounded, SaveRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const AIPersonality = () => {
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
          borderRadius: 4,
          border: 1,
          borderColor: "divider",
        }}
      >
        <CardContent sx={{ p: { xs: 2, md: 4 } }}>
          <Stack spacing={3}>
            <FormControl fullWidth>
              <InputLabel>لحن پاسخ</InputLabel>

              <Select defaultValue="friendly" label="لحن پاسخ">
                <MenuItem value="friendly">دوستانه</MenuItem>

                <MenuItem value="formal">رسمی</MenuItem>

                <MenuItem value="professional">حرفه‌ای</MenuItem>

                <MenuItem value="short">کوتاه و مستقیم</MenuItem>
              </Select>
            </FormControl>

            <TextField
              label="دستورالعمل شخصیت"
              multiline
              minRows={6}
              fullWidth
              placeholder="مثلاً همیشه محترمانه، کوتاه و دقیق پاسخ بده..."
            />

            <Box>
              <Chip label="محترمانه" sx={{ mr: 1 }} />
              <Chip label="حرفه‌ای" sx={{ mr: 1 }} />
              <Chip label="کوتاه" sx={{ mr: 1 }} />
            </Box>

            <Button
              variant="contained"
              startIcon={<SaveRounded />}
              sx={{ alignSelf: "flex-start" }}
            >
              ذخیره شخصیت
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AIPersonality;
