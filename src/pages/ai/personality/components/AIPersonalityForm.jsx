import {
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
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { SaveRounded } from "@mui/icons-material";

import { personalityTags, tones } from "../data/aiPersonalityData";

const AIPersonalityForm = ({ personality, saving, onChange, onSave }) => {
  return (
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
            <Typography variant="h6" fontWeight={700}>
              نحوه پاسخ‌گویی
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              لحن و دستورالعمل‌های رفتاری هوش مصنوعی را مشخص کنید.
            </Typography>
          </Box>

          <Divider />

          <FormControl fullWidth>
            <InputLabel id="ai-tone-label">لحن پاسخ</InputLabel>

            <Select
              labelId="ai-tone-label"
              value={personality.tone}
              label="لحن پاسخ"
              onChange={(event) => onChange("tone", event.target.value)}
              sx={{
                direction: "ltr",
                textAlign: "left",
              }}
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
            onChange={(event) => onChange("instructions", event.target.value)}
            multiline
            minRows={6}
            fullWidth
            placeholder="مثلاً همیشه محترمانه، کوتاه و دقیق پاسخ بده..."
            helperText="دستورالعمل‌هایی که AI باید هنگام تولید پاسخ رعایت کند."
          />

          <Box>
            <Typography
              sx={{
                mb: 1.25,
                fontSize: "0.875rem",
                fontWeight: 600,
              }}
            >
              ویژگی‌های پیشنهادی
            </Typography>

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
            {saving ? "در حال ذخیره..." : "ذخیره شخصیت"}
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default AIPersonalityForm;
