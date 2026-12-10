import { useLanguage } from "./LanguageProvider";
import { Reveal, SectionLabel } from "./Reveal";

const disciplines = ["Multimedia", "UX/UI design", "Visual communication", "Frontend development"];

export function About() {
  const { t } = useLanguage();
  return (
    <section id="about" className="scroll-mt-16 border-t border-rule">
      <div className="mx-auto grid max-w-[90rem] gap-10 px-5 py-20 md:px-10 md:py-32 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <SectionLabel>{t("About")}</SectionLabel>
        </Reveal>
        <div className="lg:col-span-8">
          <Reveal>
            <p className="font-folio-display text-3xl font-medium leading-[1.15] tracking-[-0.02em] text-balance md:text-5xl">
              {t("I design digital products and build them, so the thinking never gets lost between a mockup and the browser.")}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="mt-12 grid gap-x-8 sm:grid-cols-2">
              {disciplines.map((d) => (
                <li key={t(d)} className="border-t border-rule py-4 font-folio-body">
                  {t(d)}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
