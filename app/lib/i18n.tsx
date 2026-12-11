import { createContext, useContext, useEffect, useState } from "react";
import { te } from "../data/telugu";

type Lang = "en" | "te";

/** Telugu is built but hidden for now. Set to true to show the English | తెలుగు switch again. */
export const LANGUAGE_SWITCH = false;

const LanguageContext = createContext<{ lang: Lang; choose: (lang: Lang) => void }>({
  lang: "en",
  choose: () => {},
});

/** English is what the prerendered pages hold; a saved Telugu choice applies after load. */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    if (LANGUAGE_SWITCH && localStorage.getItem("lang") === "te") setLang("te");
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const choose = (next: Lang) => {
    setLang(next);
    localStorage.setItem("lang", next);
  };
  return <LanguageContext.Provider value={{ lang, choose }}>{children}</LanguageContext.Provider>;
}

export const useLang = () => useContext(LanguageContext);

/** Looks a text up in the Telugu list; anything not listed stays in English. */
export function useT() {
  const { lang } = useLang();
  return (text: string) => (lang === "te" ? (te[text] ?? text) : text);
}
