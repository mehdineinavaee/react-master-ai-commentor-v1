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
  DeleteOutlineRounded,
  EditRounded,
  MessageRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const messages = [
  {
    id: 1,
    title: "پیام خوش‌آمدگویی",
    trigger: "اولین پیام کاربر",
    active: true,
  },
  {
    id: 2,
    title: "ارسال لینک خرید",
    trigger: "کلمه خرید",
    active: true,
  },
  {
    id: 3,
    title: "پاسخ خارج از ساعات کاری",
    trigger: "ساعات غیرکاری",
    active: false,
  },
];

const AutomaticMessages = () => {
  return (
    <Box>
      <PageHeader
        title="پیام‌های خودکار"
        description="مدیریت پیام‌های خودکار"
        icon={MessageRounded}
        action={
          <Button variant="contained" startIcon={<AddRounded />}>
            پیام جدید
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
          {messages.map((item) => (
            <Box
              key={item.id}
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
                    {item.trigger}
                  </Typography>

                  <Chip
                    label={item.active ? "فعال" : "غیرفعال"}
                    color={item.active ? "success" : "default"}
                    size="small"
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

export default AutomaticMessages;
