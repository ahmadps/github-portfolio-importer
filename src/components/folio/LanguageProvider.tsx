import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { arabic, type Language } from "./language";

const LanguageContext = createContext({ language: "en" as Language, ready: false, setLanguage: (_language: Language) => {}, t: (text: string) => text });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, updateLanguage] = useState<Language>("en");
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    return () => { document.documentElement.lang = "en"; document.documentElement.dir = "ltr"; };
  }, [language]);
  const setLanguage = (next: Language) => {
    updateLanguage(next);
  };
  return <LanguageContext.Provider value={{ language, ready, setLanguage, t: (text) => language === "ar" ? arabic[text] ?? text : text }}>
    <div lang={language} dir={language === "ar" ? "rtl" : "ltr"} className={language === "ar" ? "folio-arabic" : ""}>{children}</div>
  </LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);
