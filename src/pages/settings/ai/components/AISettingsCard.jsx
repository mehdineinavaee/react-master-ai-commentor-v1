import { AutoAwesomeRounded, SaveRounded } from "@mui/icons-material";

import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

export default function AISettingsCard({ children, onSave }) {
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
          <Stack direction="row" spacing={2} sx={{ alignItems: "flex-start" }}>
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

          {children}

          <Divider />

          <Button
            variant="contained"
            size="large"
            startIcon={<SaveRounded />}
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
            ذخیره تنظیمات
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
