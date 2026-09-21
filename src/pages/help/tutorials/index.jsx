import { useMemo, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import {
  AccessTimeRounded,
  ArrowBackRounded,
  AutoAwesomeRounded,
  BookRounded,
  PlayCircleOutlineRounded,
  SearchRounded,
} from "@mui/icons-material";

const tutorials = [
  {
    id: 1,
    title: "شروع کار با اتوماسیون اینستاگرام",
    description:
      "با ساخت اولین اتوماسیون آشنا شوید و یاد بگیرید چگونه فرآیندهای تکراری اینستاگرام را خودکار کنید.",
    category: "شروع سریع",
    duration: "8 دقیقه",
    level: "مقدماتی",
    icon: AutoAwesomeRounded,
  },
  {
    id: 2,
    title: "اتصال حساب اینستاگرام",
    description:
      "نحوه اتصال حساب اینستاگرام و مدیریت حساب‌های متصل به سیستم را یاد بگیرید.",
    category: "اینستاگرام",
    duration: "6 دقیقه",
    level: "مقدماتی",
    icon: BookRounded,
  },
  {
    id: 3,
    title: "ساخت اتوماسیون کامنت",
    description:
      "یک قانون خودکار برای پاسخ‌گویی به کامنت‌های کاربران ایجاد و مدیریت کنید.",
    category: "اتوماسیون",
    duration: "10 دقیقه",
    level: "متوسط",
    icon: PlayCircleOutlineRounded,
  },
  {
    id: 4,
    title: "اتوماسیون پیام‌های دایرکت",
    description:
      "برای کلمات و پیام‌های مشخص، پاسخ خودکار در دایرکت تنظیم کنید.",
    category: "اتوماسیون",
    duration: "12 دقیقه",
    level: "متوسط",
    icon: PlayCircleOutlineRounded,
  },
  {
    id: 5,
    title: "تنظیم شخصیت هوش مصنوعی",
    description:
      "لحن و دستورالعمل‌های پاسخ‌گویی هوش مصنوعی را متناسب با برند خود تنظیم کنید.",
    category: "هوش مصنوعی",
    duration: "9 دقیقه",
    level: "متوسط",
    icon: AutoAwesomeRounded,
  },
  {
    id: 6,
    title: "افزودن دانش به هوش مصنوعی",
    description:
      "منابع اطلاعاتی موردنیاز هوش مصنوعی را اضافه کنید تا پاسخ‌های دقیق‌تری دریافت کنید.",
    category: "هوش مصنوعی",
    duration: "11 دقیقه",
    level: "پیشرفته",
    icon: BookRounded,
  },
  {
    id: 7,
    title: "گزارش‌ها و آمار عملکرد",
    description:
      "با گزارش‌های سیستم آشنا شوید و عملکرد اتوماسیون‌ها و پیام‌ها را بررسی کنید.",
    category: "گزارش‌ها",
    duration: "7 دقیقه",
    level: "مقدماتی",
    icon: BookRounded,
  },
  {
    id: 8,
    title: "تنظیمات حساب و امنیت",
    description:
      "تنظیمات حساب، اعلان‌ها، امنیت و نشست‌های فعال را مدیریت کنید.",
    category: "تنظیمات",
    duration: "8 دقیقه",
    level: "مقدماتی",
    icon: BookRounded,
  },
];

const categories = ["همه", ...new Set(tutorials.map((item) => item.category))];

export default function Tutorials() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("همه");

  const filteredTutorials = useMemo(() => {
    const query = search.trim().toLowerCase();

    return tutorials.filter((tutorial) => {
      const matchesCategory =
        category === "همه" || tutorial.category === category;

      const matchesSearch =
        !query ||
        tutorial.title.toLowerCase().includes(query) ||
        tutorial.description.toLowerCase().includes(query) ||
        tutorial.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [search, category]);

  return (
    <Box sx={{ maxWidth: 1600, mx: "auto", pb: { xs: 3, sm: 4 } }}>
      {/* Header */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{
          mb: 3,
          alignItems: { xs: "flex-start", sm: "center" },
          justifyContent: "space-between",
        }}
      >
        <Box>
          <Typography variant="h4" fontWeight={800} gutterBottom>
            آموزش‌ها
          </Typography>

          <Typography variant="body1" color="text.secondary">
            آموزش‌های کاربردی برای استفاده بهتر از امکانات سیستم
          </Typography>
        </Box>

        <Button
          variant="contained"
          size="large"
          startIcon={<BookRounded />}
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
          شروع یادگیری
        </Button>
      </Stack>

      {/* Search & Categories */}
      <Card
        sx={{
          mb: 3,
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          boxShadow: "none",
          overflow: "hidden",
        }}
      >
        <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
          <Stack spacing={2.5}>
            <TextField
              fullWidth
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="جستجو در آموزش‌ها..."
              slotProps={{
                htmlInput: {
                  dir: "rtl",
                },
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchRounded color="action" />
                    </InputAdornment>
                  ),
                },
              }}
            />

            <Box
              sx={{
                display: "flex",
                gap: 1,
                flexWrap: "wrap",
              }}
            >
              {categories.map((item) => (
                <Chip
                  key={item}
                  label={item}
                  clickable
                  onClick={() => setCategory(item)}
                  color={category === item ? "primary" : "default"}
                  variant={category === item ? "filled" : "outlined"}
                  sx={{
                    borderRadius: 1.5,
                    fontWeight: 600,
                  }}
                />
              ))}
            </Box>
          </Stack>
        </CardContent>
      </Card>

      {/* Tutorials */}
      <Grid container spacing={{ xs: 2, sm: 3 }}>
        {filteredTutorials.map((tutorial) => {
          const Icon = tutorial.icon;

          return (
            <Grid key={tutorial.id} size={{ xs: 12, sm: 6, lg: 4 }}>
              <Card
                sx={{
                  height: "100%",
                  borderRadius: 3,
                  border: "1px solid",
                  borderColor: "divider",
                  boxShadow: "none",
                  overflow: "hidden",
                  transition: "border-color 0.2s ease",
                  "&:hover": {
                    borderColor: "primary.main",
                  },
                }}
              >
                <CardContent
                  sx={{
                    height: "100%",
                    p: { xs: 2.5, sm: 3 },
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <Stack
                    direction="row"
                    spacing={2}
                    sx={{
                      alignItems: "flex-start",
                    }}
                  >
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        flexShrink: 0,
                        borderRadius: 2,
                        bgcolor: "action.hover",
                        color: "primary.main",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Icon />
                    </Box>

                    <Box
                      sx={{
                        minWidth: 0,
                        flex: 1,
                      }}
                    >
                      <Typography
                        variant="h6"
                        fontWeight={700}
                        sx={{
                          lineHeight: 1.5,
                        }}
                      >
                        {tutorial.title}
                      </Typography>

                      <Chip
                        label={tutorial.category}
                        size="small"
                        color="primary"
                        variant="outlined"
                        sx={{
                          mt: 1,
                          borderRadius: 1.5,
                          fontWeight: 600,
                        }}
                      />
                    </Box>
                  </Stack>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      mt: 2,
                      lineHeight: 1.9,
                      flex: 1,
                    }}
                  >
                    {tutorial.description}
                  </Typography>

                  <Divider sx={{ my: 2.5 }} />

                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={1.5}
                    sx={{
                      alignItems: {
                        xs: "flex-start",
                        sm: "center",
                      },
                      justifyContent: "space-between",
                    }}
                  >
                    <Stack
                      direction="row"
                      spacing={1.5}
                      sx={{
                        alignItems: "center",
                      }}
                    >
                      <Stack
                        direction="row"
                        spacing={0.5}
                        sx={{
                          alignItems: "center",
                        }}
                      >
                        <AccessTimeRounded
                          sx={{ fontSize: 18 }}
                          color="action"
                        />

                        <Typography
                          variant="body2"
                          color="text.secondary"
                        >
                          {tutorial.duration}
                        </Typography>
                      </Stack>

                      <Chip
                        label={tutorial.level}
                        size="small"
                        variant="outlined"
                        sx={{
                          borderRadius: 1.5,
                          fontWeight: 500,
                        }}
                      />
                    </Stack>

                    <Button
                      size="small"
                      endIcon={<ArrowBackRounded />}
                      sx={{
                        borderRadius: 2,
                        fontWeight: 600,
                      }}
                    >
                      مشاهده آموزش
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {/* Empty State */}
      {filteredTutorials.length === 0 && (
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

            <Typography
              variant="h6"
              fontWeight={700}
              gutterBottom
            >
              آموزشی پیدا نشد
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
            >
              عبارت جستجو یا دسته‌بندی انتخاب‌شده را تغییر دهید.
            </Typography>
          </CardContent>
        </Card>
      )}
    </Box>
  );
}