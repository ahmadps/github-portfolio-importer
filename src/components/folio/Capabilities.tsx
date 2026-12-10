import { useLanguage } from "./LanguageProvider";
import { capabilities } from "../../data/portfolio";
import { Reveal, SectionLabel } from "./Reveal";

export function Capabilities() {
  const { t, t: translateTag } = useLanguage();
  return (
    <section id="expertise" className="scroll-mt-16 bg-ink text-paper">
      <div className="mx-auto max-w-[90rem] px-5 py-20 md:px-10 md:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-4">
            <p className="font-folio-body text-xs font-medium uppercase tracking-[0.18em] text-paper/60">
              {t("Expertise")}
            </p>
            <h2 className="mt-4 font-folio-display text-5xl font-semibold leading-none tracking-[-0.03em] md:text-6xl">
              {t("Design and code, one practice.")}
            </h2>
          </Reveal>

          <ul className="lg:col-span-8">
            {capabilities.map((c, i) => (
              <li key={t(c.title)} className="border-t border-paper/20 last:border-b">
                <Reveal delay={i * 0.06}>
                  <div className="group grid gap-4 py-8 transition-[padding] duration-500 hover:pl-3 md:grid-cols-5 md:gap-8 md:py-10">
                    <h3 className="font-folio-display text-2xl font-semibold tracking-tight md:col-span-2 md:text-3xl">
                      {t(c.title)}
                    </h3>
                    <div className="md:col-span-3">
                      <p className="max-w-lg font-folio-body leading-relaxed text-paper/75">{t(c.text)}</p>
                      <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-paper/60">
                        {c.tags.map((t) => (
                          <li key={t}>{translateTag(t)}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
