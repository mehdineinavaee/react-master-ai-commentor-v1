import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  Stack,
  Switch,
  Typography,
} from "@mui/material";

import {
  AddRounded,
  ChatRounded,
  DeleteOutlineRounded,
  EditRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const rules = [
  {
    title: "پاسخ به سوالات قیمت",
    description: "وقتی کاربر درباره قیمت سوال کند.",
    active: true,
  },
  {
    title: "پاسخ به تشکر",
    description: "پاسخ خودکار به کامنت‌های تشکر.",
    active: true,
  },
  {
    title: "پاسخ خوش‌آمدگویی",
    description: "ارسال پیام برای کامنت‌های جدید.",
    active: false,
  },
];

const AutomaticComments = () => {
  return (
    <Box>
      <PageHeader
        title="کامنت‌های خودکار"
        description="مدیریت پاسخ خودکار به کامنت‌ها"
        icon={ChatRounded}
        action={
          <Button variant="contained" startIcon={<AddRounded />}>
            قانون جدید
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
          {rules.map((item) => (
            <Box
              key={item.title}
              sx={{
                p: 2.5,
                borderBottom: 1,
                borderColor: "divider",
              }}
            >
              <Stack
                direction={{
                  xs: "column",
                  md: "row",
                }}
                spacing={2}
                sx={{
                  alignItems: {
                    xs: "flex-start",
                    md: "center",
                  },
                }}
              >
                <Box sx={{ flex: 1 }}>
                  <Typography fontWeight={700}>{item.title}</Typography>

                  <Typography variant="body2" color="text.secondary">
                    {item.description}
                  </Typography>

                  <Chip
                    label={item.active ? "فعال" : "غیرفعال"}
                    size="small"
                    color={item.active ? "success" : "default"}
                    sx={{ mt: 1 }}
                  />
                </Box>

                <Switch defaultChecked={item.active} />

                <IconButton>
                  <EditRounded />
                </IconButton>

                <IconButton>
                  <DeleteOutlineRounded />
                </IconButton>
              </Stack>
            </Box>
          ))}
        </CardContent>
      </Card>
    </Box>
  );
};

export default AutomaticComments;
