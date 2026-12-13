import { createFileRoute } from "@tanstack/react-router";
import { LanguageProvider, useLanguage } from "../components/folio/LanguageProvider";
import { SiteHeader } from "../components/folio/SiteHeader";
import { Hero } from "../components/folio/Hero";
import { SkillsMarquee } from "../components/folio/SkillsMarquee";
import { SelectedWork } from "../components/folio/SelectedWork";
import { Capabilities } from "../components/folio/Capabilities";
import { Experience } from "../components/folio/Experience";
import { About } from "../components/folio/About";
import { Contact } from "../components/folio/Contact";
import { FloatingWhatsApp } from "../components/folio/FloatingWhatsApp";

const title = "Ahmad Lubbad | Digital Product Designer & Frontend Engineer";
const description =
  "Portfolio of Ahmad Lubbad, a digital product designer and frontend engineer combining multimedia, UX/UI design, visual communication and frontend development.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#f3f4f6" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600&family=Geist:wght@400;500&display=swap",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return <LanguageProvider><PortfolioContent /></LanguageProvider>;
}

function PortfolioContent() {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-paper font-folio-body text-ink antialiased selection:bg-signal selection:text-on-signal">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        {t("Skip to selected work")}
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <SkillsMarquee />
        <SelectedWork />
        <Capabilities />
        <Experience />
        <About />
        <Contact />
      </main>
      <FloatingWhatsApp />
    </div>
  );
}
