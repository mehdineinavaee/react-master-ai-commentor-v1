import {
    CommentRounded,
    MarkEmailUnreadRounded,
    PlayCircleRounded,
    ShoppingBagRounded,
    SubscriptionsRounded,
} from "@mui/icons-material";

export const STORAGE_KEY = "notification-settings";

export const defaultSettings = {
    automation: true,
    messages: true,
    comments: true,
    subscription: true,
    marketing: false,
};

export const notificationItems = [
    {
        key: "automation",
        title: "اعلان اجرای اتوماسیون‌ها",
        description: "هنگام اجرای موفق یا ناموفق اتوماسیون‌ها اطلاع‌رسانی شود.",
    },
    {
        key: "messages",
        title: "اعلان پیام‌های جدید",
        description: "هنگام دریافت پیام جدید اعلان دریافت کنید.",
    },
    {
        key: "comments",
        title: "اعلان کامنت‌های جدید",
        description: "هنگام دریافت کامنت جدید اعلان دریافت کنید.",
    },
    {
        key: "subscription",
        title: "اعلان وضعیت اشتراک",
        description: "درباره وضعیت و زمان پایان اشتراک اطلاع‌رسانی شود.",
    },
    {
        key: "marketing",
        title: "اعلان‌های تبلیغاتی",
        description: "پیشنهادها، اخبار و اطلاعیه‌های تبلیغاتی دریافت شود.",
    },
];

export const previewNotifications = [
    {
        key: "messages",
        title: "پیام جدید",
        description: "یک پیام جدید از کاربر دریافت شد.",
        time: "همین الان",
        icon: MarkEmailUnreadRounded,
    },
    {
        key: "comments",
        title: "کامنت جدید",
        description: "یک کامنت جدید روی پست شما ثبت شد.",
        time: "۲ دقیقه پیش",
        icon: CommentRounded,
    },
    {
        key: "automation",
        title: "اتوماسیون اجرا شد",
        description: "اتوماسیون پاسخ خودکار با موفقیت اجرا شد.",
        time: "۵ دقیقه پیش",
        icon: PlayCircleRounded,
    },
    {
        key: "subscription",
        title: "وضعیت اشتراک",
        description: "اشتراک شما به‌زودی تمدید می‌شود.",
        time: "امروز",
        icon: SubscriptionsRounded,
    },
    {
        key: "marketing",
        title: "پیشنهاد جدید",
        description: "یک پیشنهاد جدید برای شما آماده شده است.",
        time: "امروز",
        icon: ShoppingBagRounded,
    },
];