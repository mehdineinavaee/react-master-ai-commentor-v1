import {
    MessageRounded,
    SendRounded,
    ForumRounded,
    ScheduleRounded,
} from "@mui/icons-material";

export const createMessageStats = (stats) => {
    const data = stats ?? {};

    return [
        {
            title: "کل پیام‌ها",
            value: data.total_messages ?? 0,
            icon: MessageRounded,
        },
        {
            title: "پیام‌های امروز",
            value: data.today_messages ?? 0,
            icon: SendRounded,
        },
        {
            title: "گفتگوهای فعال",
            value: data.active_conversations ?? 0,
            icon: ForumRounded,
        },
        {
            title: "در انتظار پاسخ",
            value: data.pending_replies ?? 0,
            icon: ScheduleRounded,
        },
    ];
};
