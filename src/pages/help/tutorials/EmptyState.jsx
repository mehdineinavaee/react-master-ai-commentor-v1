import { SearchRounded } from "@mui/icons-material";
import { Card, CardContent, Typography } from "@mui/material";

export default function EmptyState() {
  return (
    <Card
      sx={{
        mt: 2,
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "none",
      }}
    >
      <CardContent
        sx={{
          py: 7,
          textAlign: "center",
        }}
      >
        <SearchRounded
          sx={{
            fontSize: 48,
            color: "text.disabled",
            mb: 1,
          }}
        />

        <Typography variant="h6" fontWeight={700} gutterBottom>
          آموزشی پیدا نشد
        </Typography>

        <Typography variant="body2" color="text.secondary">
          عبارت جستجو یا دسته‌بندی انتخاب‌شده را تغییر دهید.
        </Typography>
      </CardContent>
    </Card>
  );
}
