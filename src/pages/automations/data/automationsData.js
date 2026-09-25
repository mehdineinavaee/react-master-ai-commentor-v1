import {
    ChatRounded,
    MessageRounded,
    AlternateEmailRounded,
    KeyRounded,
} from "@mui/icons-material";

export const automations = [
    {
        title: "پاسخ خودکار کامنت",
        type: "کامنت",
        active: true,
        icon: ChatRounded,
    },
    {
        title: "پاسخ خودکار دایرکت",
        type: "دایرکت",
        active: true,
        icon: MessageRounded,
    },
    {
        title: "پاسخ به منشن",
        type: "منشن",
        active: false,
        icon: AlternateEmailRounded,
    },
    {
        title: "پاسخ بر اساس کلمه کلیدی",
        type: "کلمه کلیدی",
        active: true,
        icon: KeyRounded,
    },
];
