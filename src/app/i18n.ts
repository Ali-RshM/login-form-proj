import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "../ locales/en.json";
import fa from "../ locales/fa.json";
import ar from "../ locales/ar.json";

const RTL_LANGUAGES = ["ar", "fa"];

const getStoredLanguage = (): string | undefined => {
  try {
    return localStorage.getItem("i18nextLng") || undefined;
  } catch {
    return undefined;
  }
};

const setStoredLanguage = (lng: string): void => {
  try {
    localStorage.setItem("i18nextLng", lng);
  } catch {
    return undefined;
  }
};

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    fa: { translation: fa },
    ar: { translation: ar },
  },
  lng: getStoredLanguage() || "en", // Load from localStorage or default to 'en'
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

// Function to get text direction based on language
export const getDirection = (language: string): "ltr" | "rtl" => {
  return RTL_LANGUAGES.includes(language) ? "rtl" : "ltr";
};

document.documentElement.dir = getDirection(i18n.language);

// Listen for language changes and update direction + localStorage
i18n.on("languageChanged", (lng) => {
  document.documentElement.dir = getDirection(lng);
  setStoredLanguage(lng);
});

export default i18n;
