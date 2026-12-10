import { useLanguage } from "./LanguageProvider";
import { profile } from "../../data/portfolio";


const links = [
  { href: "#work", label: "Work" },
  { href: "#expertise", label: "Expertise" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  const { t, language, ready, setLanguage } = useLanguage();
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper">
      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-3 px-5 md:px-10">
        <a href="#top" className="min-w-0 truncate font-folio-display text-lg font-semibold tracking-tight">
          {t(profile.name)}
        </a>
        <nav aria-label={t("Primary")} className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="link-underline pb-0.5 text-sm">
              {t(l.label)}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" disabled={!ready} onClick={() => setLanguage(language === "en" ? "ar" : "en")} aria-label={language === "en" ? "Switch to Arabic" : "Switch to English"} lang={language === "en" ? "ar" : "en"} className="rounded-full border border-rule px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal">
            {language === "en" ? "العربية" : "English"}
          </button>
        <a
          href="#contact"
          className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-signal hover:text-on-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
        >
          {t("Let's talk")}
        </a>
        </div>
      </div>
    </header>
  );
}
