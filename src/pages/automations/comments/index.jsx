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

const rows = [
  {
    id: 1,
    title: "پاسخ به کامنت‌های قیمت",
    keyword: "قیمت",
    response: "سلام، برای اطلاع از قیمت لطفاً دایرکت دهید.",
    active: true,
  },
  {
    id: 2,
    title: "پاسخ به کامنت خرید",
    keyword: "خرید",
    response: "برای ثبت سفارش به لینک موجود در بیو مراجعه کنید.",
    active: true,
  },
  {
    id: 3,
    title: "پاسخ عمومی",
    keyword: "سلام",
    response: "سلام، خوشحالیم که همراه ما هستید.",
    active: false,
  },
];

const AutomationComments = () => {
  return (
    <Box>
      <PageHeader
        title="اتوماسیون کامنت"
        description="مدیریت پاسخ‌های خودکار به کامنت‌ها"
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
          {rows.map((row) => (
            <Box
              key={row.id}
              sx={{
                p: 2.5,
                borderBottom: 1,
                borderColor: "divider",
                "&:last-child": {
                  borderBottom: 0,
                },
              }}
            >
              <Stack
                direction={{
                  xs: "column",
                  md: "row",
                }}
                sx={{
                  alignItems: {
                    xs: "flex-start",
                    md: "center",
                  },
                }}
                spacing={2}
              >
                <Box sx={{ flex: 1 }}>
                  <Typography fontWeight={700}>{row.title}</Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 0.5 }}
                  >
                    {row.response}
                  </Typography>

                  <Chip
                    label={`کلمه کلیدی: ${row.keyword}`}
                    size="small"
                    sx={{ mt: 1.5 }}
                  />
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <Switch defaultChecked={row.active} />

                  <IconButton>
                    <EditRounded />
                  </IconButton>

                  <IconButton>
                    <DeleteOutlineRounded />
                  </IconButton>
                </Box>
              </Stack>
            </Box>
          ))}
        </CardContent>
      </Card>
    </Box>
  );
};

export default AutomationComments;
