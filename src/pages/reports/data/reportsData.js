import {
    AssessmentRounded,
    AutoAwesomeRounded,
    ChatRounded,
    MessageRounded,
} from "@mui/icons-material";

export const defaultStats = [
    {
        id: "automation",
        title: "اجرای اتوماسیون",
        value: 24842,
        icon: AutoAwesomeRounded,
    },
    {
        id: "messages",
        title: "پیام‌ها",
        value: 18421,
        icon: MessageRounded,
    },
    {
        id: "comments",
        title: "کامنت‌ها",
        value: 32810,
        icon: ChatRounded,
    },
    {
        id: "ai",
        title: "درخواست AI",
        value: 8421,
        icon: AssessmentRounded,
    },
];

export const defaultWeeklyActivity = [
    { day: "شنبه", value: 420 },
    { day: "یکشنبه", value: 680 },
    { day: "دوشنبه", value: 540 },
    { day: "سه‌شنبه", value: 820 },
    { day: "چهارشنبه", value: 710 },
    { day: "پنجشنبه", value: 920 },
    { day: "جمعه", value: 640 },
];
