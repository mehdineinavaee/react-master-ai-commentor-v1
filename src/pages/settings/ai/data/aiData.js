export const STORAGE_KEY = "ai-settings";

export const defaultSettings = {
    model: "default",
    maxResponseLength: 500,
    enabled: true,
};

export const modelNames = {
    default: "مدل پیش‌فرض",
    advanced: "مدل پیشرفته",
};

export const modelOptions = [
    {
        value: "default",
        label: "مدل پیش‌فرض",
    },
    {
        value: "advanced",
        label: "مدل پیشرفته",
    },
];

export const getResponseText = (settings) => {
    if (!settings.enabled) {
        return "پاسخ‌گویی هوشمند در حال حاضر غیرفعال است.";
    }

    if (settings.model === "advanced") {
        return "سلام 👋\nپیام شما دریافت شد. این پاسخ توسط مدل پیشرفته هوش مصنوعی تولید شده است و می‌تواند بر اساس متن پیام، پاسخ مناسب و دقیق‌تری ارائه دهد.";
    }

    return "سلام 👋\nپیام شما دریافت شد. این یک پاسخ نمونه از هوش مصنوعی است که بر اساس تنظیمات فعلی شما تولید شده است.";
};