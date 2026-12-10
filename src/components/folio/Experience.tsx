import { useLanguage } from "./LanguageProvider";
import { ArrowUpRight } from "lucide-react";
import { Reveal, SectionLabel } from "./Reveal";

export function Experience() {
  const { t } = useLanguage();
  return (
    <section id="experience" className="scroll-mt-16 border-t border-rule">
      <div className="mx-auto grid max-w-[90rem] gap-10 px-5 py-20 md:px-10 md:py-32 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <SectionLabel>{t("Experience")}</SectionLabel>
          <h2 className="mt-4 font-folio-display text-5xl font-semibold leading-none tracking-[-0.03em] md:text-6xl">
            {t("Professional history")}
          </h2>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6">
          <p className="max-w-xl font-folio-body text-lg leading-relaxed text-pretty">
            {t("Want the full story of where I have worked and what I have shipped? Send me a message and I will walk you through it.")}
          </p>
          <a
            href="#contact"
            className="group mt-8 inline-flex items-center gap-2 border-b border-ink pb-1 text-base font-medium transition-colors hover:border-signal hover:text-signal"
          >
            {t("Let's talk")}
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
