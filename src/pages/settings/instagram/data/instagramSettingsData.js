import {
    MessageRounded,
    PlayCircleRounded,
    WifiRounded,
} from "@mui/icons-material";

export const STORAGE_KEY = "instagram-settings";

export const DEFAULT_INSTAGRAM_SETTINGS = {
    disconnectNotification: true,
    automaticAutomation: true,
    automaticMessages: true,
};

export const SETTING_ITEMS = [
    {
        key: "disconnectNotification",
        title: "اعلان قطع اتصال",
        description:
            "در صورت قطع شدن اتصال حساب اینستاگرام، اعلان دریافت کنید.",
    },
    {
        key: "automaticAutomation",
        title: "اجرای خودکار اتوماسیون‌ها",
        description:
            "اتوماسیون‌های فعال به‌صورت خودکار برای حساب‌های متصل اجرا شوند.",
    },
    {
        key: "automaticMessages",
        title: "دریافت خودکار پیام‌ها",
        description:
            "پیام‌های جدید اینستاگرام به‌صورت خودکار دریافت و پردازش شوند.",
    },
];

export const FEATURE_ITEMS = [
    {
        key: "automaticMessages",
        title: "پیام‌ها",
        description: "دریافت خودکار پیام‌های جدید",
        icon: MessageRounded,
    },
    {
        key: "automaticAutomation",
        title: "اتوماسیون",
        description: "اجرای خودکار قوانین فعال",
        icon: PlayCircleRounded,
    },
    {
        key: "disconnectNotification",
        title: "اتصال",
        description: "اعلان هنگام قطع اتصال",
        icon: WifiRounded,
    },
];