import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";

import {
  AddRounded,
  DeleteOutlineRounded,
  EditRounded,
  LinkRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const links = [
  {
    title: "خرید محصول",
    url: "example.com/buy",
    clicks: 1284,
    active: true,
  },
  {
    title: "مشاوره",
    url: "example.com/contact",
    clicks: 642,
    active: true,
  },
  {
    title: "صفحه معرفی",
    url: "example.com/about",
    clicks: 321,
    active: false,
  },
];

const LinksList = () => {
  return (
    <Box>
      <PageHeader
        title="لیست لینک‌ها"
        description="مدیریت لینک‌های ساخته شده"
        icon={LinkRounded}
        action={
          <Button variant="contained" startIcon={<AddRounded />}>
            لینک جدید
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
          {links.map((link) => (
            <Box
              key={link.title}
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
                  <Typography fontWeight={700}>{link.title}</Typography>

                  <Typography variant="body2" color="text.secondary">
                    {link.url}
                  </Typography>
                </Box>

                <Typography variant="body2">
                  {link.clicks.toLocaleString("fa-IR")} کلیک
                </Typography>

                <Chip
                  label={link.active ? "فعال" : "غیرفعال"}
                  color={link.active ? "success" : "default"}
                  size="small"
                />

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

export default LinksList;
