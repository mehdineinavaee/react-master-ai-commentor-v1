import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";

import {
  AddRounded,
  DeleteOutlineRounded,
  DescriptionRounded,
  MenuBookRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const sources = [
  {
    title: "معرفی محصولات",
    type: "PDF",
    size: "2.4 MB",
  },
  {
    title: "سوالات متداول",
    type: "Text",
    size: "84 KB",
  },
  {
    title: "قوانین ارسال",
    type: "PDF",
    size: "1.1 MB",
  },
];

const AIKnowledge = () => {
  return (
    <Box>
      <PageHeader
        title="پایگاه دانش"
        description="منابعی که هوش مصنوعی برای پاسخ‌گویی استفاده می‌کند"
        icon={MenuBookRounded}
        action={
          <Button variant="contained" startIcon={<AddRounded />}>
            افزودن منبع
          </Button>
        }
      />

      <Card
        sx={{
          borderRadius: 4,
          border: 1,
          borderColor: "divider",
        }}
      >
        <CardContent sx={{ p: 0 }}>
          {sources.map((source) => (
            <Box
              key={source.title}
              sx={{
                p: 2.5,
                display: "flex",
                alignItems: "center",
                gap: 2,
                borderBottom: 1,
                borderColor: "divider",
              }}
            >
              <Box
                sx={{
                  width: 46,
                  height: 46,
                  borderRadius: 3,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                }}
              >
                <DescriptionRounded />
              </Box>

              <Box sx={{ flex: 1 }}>
                <Typography fontWeight={700}>{source.title}</Typography>

                <Typography variant="caption" color="text.secondary">
                  {source.size}
                </Typography>
              </Box>

              <Chip label={source.type} size="small" />

              <IconButton>
                <DeleteOutlineRounded />
              </IconButton>
            </Box>
          ))}
        </CardContent>
      </Card>
    </Box>
  );
};

export default AIKnowledge;
