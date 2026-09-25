export const STORAGE_KEY = "ai-personality";

export const defaultPersonality = {
    tone: "friendly",
    instructions: "",
};

export const tones = [
    {
        value: "friendly",
        label: "دوستانه",
    },
    {
        value: "formal",
        label: "رسمی",
    },
    {
        value: "professional",
        label: "حرفه‌ای",
    },
    {
        value: "short",
        label: "کوتاه و مستقیم",
    },
];

export const personalityTags = [
    "محترمانه",
    "حرفه‌ای",
    "کوتاه",
];

export const toneDescriptions = {
    friendly: "صمیمی، گرم و دوستانه",
    formal: "رسمی، مؤدبانه و ساختارمند",
    professional: "حرفه‌ای، دقیق و قابل اعتماد",
    short: "کوتاه، مستقیم و بدون توضیحات اضافه",
};
