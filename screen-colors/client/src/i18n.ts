import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

// Import translation files
import en from "./locales/en/translation.json";
import fr from "./locales/fr/translation.json";
// import pt from "./locales/pt/translation.json";
// import tr from "./locales/tr/translation.json";
// import pl from "./locales/pl/translation.json";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "en",
    lng: "en",

    resources: {
      en: { translation: en },
      fr: { translation: fr },
      // pt: { translation: pt },
      // tr: { translation: tr },
      // pl: { translation: pl },
    },

    ns: ["translation"],
    defaultNS: "translation",

    interpolation: {
      escapeValue: false,
    },

    // Crucial for reading language from URL path (e.g., /fr)
    detection: {
      order: ["path", "cookie", "localStorage", "navigator"],
      lookupFromPathIndex: 0,
    },

    cacheUserLanguage: true,
  });

export default i18n;
