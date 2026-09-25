export const STORAGE_KEY = "ai-settings";

export const defaultSettings = {
    model: "gpt",
    creativity: 60,
    enabled: true,
};

export const modelNames = {
    gpt: "GPT",
    gemini: "Gemini",
    claude: "Claude",
};

export const getResponseText = (settings) => {
    if (!settings.enabled) {
        return "هوش مصنوعی در حال حاضر غیرفعال است.";
    }

    if (settings.creativity >= 80) {
        return "حتماً! با کمال میل 😊\nبذار یک پاسخ خلاقانه و متفاوت برات آماده کنم.";
    }

    if (settings.creativity >= 40) {
        return "حتماً! خوشحال می‌شم کمکت کنم.\nدر ادامه می‌تونیم موضوع رو با هم بررسی کنیم.";
    }

    return "حتماً. اطلاعات مورد نیاز را بررسی می‌کنم و پاسخ مناسب را ارائه می‌دهم.";
};
