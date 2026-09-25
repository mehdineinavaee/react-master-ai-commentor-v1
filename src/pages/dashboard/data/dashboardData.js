import {
    ChatBubbleOutlineOutlined,
    CommentOutlined,
    SmartToyOutlined,
    PeopleOutlineOutlined,
} from "@mui/icons-material";

export const instagramAccounts = [
    {
        id: 1,
        username: "@masterit",
        name: "Master It",
        followers: 12480,
        messages: 428,
        comments: 312,
        status: "active",
    },
    {
        id: 2,
        username: "@masterit_ai",
        name: "Master It AI",
        followers: 8450,
        messages: 356,
        comments: 248,
        status: "active",
    },
    {
        id: 3,
        username: "@masterit_academy",
        name: "Master It Academy",
        followers: 5280,
        messages: 214,
        comments: 186,
        status: "active",
    },
];

export const automationStats = [
    {
        title: "دایرکت‌های خودکار",
        value: "1,284",
        change: "+18.4%",
        icon: ChatBubbleOutlineOutlined,
    },
    {
        title: "کامنت‌های پردازش‌شده",
        value: "846",
        change: "+12.8%",
        icon: CommentOutlined,
    },
    {
        title: "پاسخ‌های AI",
        value: "532",
        change: "+24.6%",
        icon: SmartToyOutlined,
    },
    {
        title: "کاربران جدید",
        value: "376",
        change: "+9.2%",
        icon: PeopleOutlineOutlined,
    },
];

export const recentActivities = [
    {
        id: 1,
        type: "comment",
        title: "کامنت جدید پردازش شد",
        description: "کاربر «محمد» کلمه «1» را ارسال کرد.",
        time: "۲ دقیقه پیش",
        status: "موفق",
    },
    {
        id: 2,
        type: "message",
        title: "دایرکت خودکار ارسال شد",
        description: "اطلاعات دوره Python برای کاربر ارسال شد.",
        time: "۵ دقیقه پیش",
        status: "موفق",
    },
    {
        id: 3,
        type: "ai",
        title: "AI به یک پیام پاسخ داد",
        description: "پاسخ توسط دستیار هوشمند تولید شد.",
        time: "۱۲ دقیقه پیش",
        status: "موفق",
    },
    {
        id: 4,
        type: "automation",
        title: "اتوماسیون اجرا شد",
        description: "اتوماسیون «دریافت کاتالوگ» اجرا شد.",
        time: "۱۸ دقیقه پیش",
        status: "موفق",
    },
];

export const activeAutomations = [
    {
        id: 1,
        title: "ارسال کاتالوگ",
        trigger: "کلمه کلیدی: 1",
        executions: 428,
        enabled: true,
    },
    {
        id: 2,
        title: "اطلاعات دوره Python",
        trigger: "کلمه کلیدی: python",
        executions: 312,
        enabled: true,
    },
    {
        id: 3,
        title: "پاسخ هوشمند AI",
        trigger: "پیام دریافتی",
        executions: 184,
        enabled: true,
    },
];
