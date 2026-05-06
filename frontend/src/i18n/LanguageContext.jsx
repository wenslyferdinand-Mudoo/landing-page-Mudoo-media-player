import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { translations, LOCALES } from "./translations";

const LanguageContext = createContext(null);

const STORAGE_KEY = "mudoo_locale";

export const LanguageProvider = ({ children }) => {
  const [locale, setLocaleState] = useState(() => {
    if (typeof window === "undefined") return "fr";
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && translations[stored]) return stored;
    const browser = (navigator.language || "fr").slice(0, 2);
    return translations[browser] ? browser : "fr";
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, locale);
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((code) => {
    if (translations[code]) setLocaleState(code);
  }, []);

  const t = useCallback(
    (path) => {
      const segments = path.split(".");
      let value = translations[locale] || translations.fr;
      for (const seg of segments) {
        if (value && typeof value === "object" && seg in value) {
          value = value[seg];
        } else {
          // fallback to FR
          let fb = translations.fr;
          for (const s of segments) {
            if (fb && typeof fb === "object" && s in fb) fb = fb[s];
            else return path;
          }
          return fb;
        }
      }
      return value;
    },
    [locale]
  );

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t, locales: LOCALES }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useI18n = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useI18n must be used inside LanguageProvider");
  return ctx;
};
