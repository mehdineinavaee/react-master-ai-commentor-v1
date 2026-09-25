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

import { AddRounded, SaveRounded } from "@mui/icons-material";

const KeywordAutomationForm = ({
  keywords,
  newKeyword,
  onNewKeywordChange,
  onAddKeyword,
  onDeleteKeyword,
}) => {
  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      onAddKeyword();
    }
  };

  return (
    <Card
      sx={{
        maxWidth: 900,
        width: "100%",
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "none",
        overflow: "hidden",
      }}
    >
      <CardContent
        sx={{
          p: {
            xs: 2.5,
            sm: 3,
            md: 4,
          },
        }}
      >
        <Stack spacing={3}>
          {/* Header */}
          <Box>
            <Typography variant="h6" fontWeight={700}>
              کلمات فعال
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 0.75 }}
            >
              با شناسایی این کلمات، عملیات مربوطه اجرا می‌شود.
            </Typography>
          </Box>

          <Divider />

          {/* Keywords */}
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 1,
            }}
          >
            {keywords.map((keyword) => (
              <Chip
                key={keyword}
                label={keyword}
                variant="outlined"
                onDelete={() => onDeleteKeyword(keyword)}
                sx={{
                  borderRadius: 1.5,
                  fontWeight: 500,
                }}
              />
            ))}
          </Box>

          <Divider />

          {/* Add Keyword */}
          <Box>
            <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1.5 }}>
              افزودن کلمه جدید
            </Typography>

            <Stack
              direction={{
                xs: "column",
                sm: "row",
              }}
              spacing={1.5}
            >
              <TextField
                fullWidth
                label="کلمه جدید"
                placeholder="مثلاً تخفیف"
                value={newKeyword}
                onChange={(event) => onNewKeywordChange(event.target.value)}
                onKeyDown={handleKeyDown}
              />

              <Button
                variant="contained"
                startIcon={<AddRounded />}
                onClick={onAddKeyword}
                sx={{
                  minWidth: {
                    xs: "100%",
                    sm: 120,
                  },
                  borderRadius: 2.5,
                  fontWeight: 600,
                  boxShadow: "none",
                  "&:hover": {
                    boxShadow: "none",
                  },
                }}
              >
                افزودن
              </Button>
            </Stack>
          </Box>

          <Divider />

          {/* Save */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              pt: 1,
            }}
          >
            <Button
              variant="contained"
              size="large"
              startIcon={<SaveRounded />}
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
              ذخیره تغییرات
            </Button>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default KeywordAutomationForm;
