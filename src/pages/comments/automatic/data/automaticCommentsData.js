export const initialRules = [
    {
        id: 1,
        title: "پاسخ به سوالات قیمت",
        description: "وقتی کاربر درباره قیمت سوال کند.",
        active: true,
        trigger: "قیمت محصول چنده؟",
        response:
            "سلام 👋\nقیمت این محصول ۵۹۰ هزار تومان است.\nاگر سوالی داشتید در خدمتم ❤️",
    },
    {
        id: 2,
        title: "پاسخ به تشکر",
        description: "پاسخ خودکار به کامنت‌های تشکر.",
        active: true,
        trigger: "ممنون از شما 🙏",
        response: "خواهش می‌کنیم ❤️\nخوشحالیم که در کنارتون هستیم.",
    },
    {
        id: 3,
        title: "پاسخ خوش‌آمدگویی",
        description: "ارسال پیام برای کامنت‌های جدید.",
        active: false,
        trigger: "سلام 👋",
        response: "سلام و خوش اومدید 🌷\nاز همراهی شما خیلی خوشحالیم.",
    },
];
