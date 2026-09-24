import { useMemo, useState } from "react";

import { Box, Button } from "@mui/material";
import { AutoAwesomeRounded, BookRounded, PlayCircleOutlineRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

import Educations from "./components/educations";
import SearchCategories from "./components/search_categories";
import EmptyState from "./components/empty_state";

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
    <Box>
      <PageHeader
        title="آموزش‌ها"
        description="آموزش‌های کاربردی برای استفاده بهتر از امکانات سیستم"
        action={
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
        }
      />

      <SearchCategories
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        categories={categories}
      />

      {filteredTutorials.length > 0 ? (
        <Educations tutorials={filteredTutorials} />
      ) : (
        <EmptyState />
      )}
    </Box>
  );
}
