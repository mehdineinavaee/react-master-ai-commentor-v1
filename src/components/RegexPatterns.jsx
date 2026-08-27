const regexPatterns = {
  englishAndSymbolsOnly: /^[A-Za-z0-9\s!@#$%^&*()\-_=+/.,:?|\\\"'<>[\]]*$/,
  numbersOnly: /^[0-9]*$/, // فقط اعداد 0 تا 9
  //   email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  //   phone: /^[0-9+]*$/, // نمونه: موبایل ایرانی
  //   username: /^[a-zA-Z0-9_]{3,20}$/,
};

export default regexPatterns;
