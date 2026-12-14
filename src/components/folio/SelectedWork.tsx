import { useLanguage } from "./LanguageProvider";
import { ArrowUpRight } from "lucide-react";
import { projects, profile } from "../../data/portfolio";
import { Reveal, SectionLabel } from "./Reveal";
import { useCallback, useState } from "react";
import { useReducedMotion } from "motion/react";
import { WorkCarousel } from "./WorkCarousel";

export function SelectedWork() {
  const { t, language } = useLanguage();
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const onActive = useCallback((i: number) => setActive(i), []);
  return (
    <section id="work" className="scroll-mt-16 border-t border-rule bg-paper">
      <div className="mx-auto max-w-[90rem] px-5 py-20 md:px-10 md:py-32">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionLabel>{t("Selected work")}</SectionLabel>
            <h2 className="mt-4 font-folio-display text-5xl font-semibold leading-none tracking-[-0.03em] md:text-7xl">
              {t("Interfaces,")}
              <br />
              {t("designed with intent.")}
            </h2>
          </div>
          <a
            href={profile.dribbble}
            target="_blank"
            rel="noreferrer"
            className="link-underline inline-flex items-center gap-1.5 self-start pb-0.5 text-sm font-medium md:self-auto"
          >
            {t("More on Dribbble")}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </Reveal>

        {!reduce && (
          <div className="mt-10">
            <WorkCarousel projects={projects} onActive={onActive} />
            <p className="mt-2 text-center text-sm text-mute">
              <span className="font-folio-display font-semibold tabular-nums text-ink">{projects[active]?.id}</span>
              {" / "}{String(projects.length).padStart(2, "0")}{" · "}
              {language === "ar" ? "اسحب للتدوير، وانقر للفتح" : "Drag to rotate, click to open"}
            </p>
          </div>
        )}

        <ul className={reduce ? "mt-14 grid gap-x-10 gap-y-14 lg:grid-cols-12" : "sr-only"}>
          {projects.map((p, i) => (
            <li key={p.id} className={p.placement}>
              <Reveal delay={(i % 2) * 0.08}>
                <a
                  href={p.original}
                  target="_blank"
                  rel="noreferrer"
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
                  aria-label={language === "ar" ? `عرض المشروع ${p.id} بالحجم الكامل` : `Open project ${p.id} full size`}
                >
                  <div className="overflow-hidden bg-muted">
                    <img
                      src={`${p.src}-1400.webp`}
                      srcSet={`${p.src}-800.webp 800w, ${p.src}-1400.webp 1400w`}
                      sizes={p.placement.includes("lg:col-span-7")
                        ? "(min-width: 1440px) 777px, (min-width: 1024px) calc(58.333vw - 64px), (min-width: 768px) calc(100vw - 80px), calc(100vw - 40px)"
                        : "(min-width: 1440px) 543px, (min-width: 1024px) calc(41.667vw - 57px), (min-width: 768px) calc(100vw - 80px), calc(100vw - 40px)"}
                      width={p.width}
                      height={p.height}
                      alt={language === "ar" ? `تصميم واجهة ويب، المشروع ${p.id}` : `Web interface design, project ${p.id}`}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-rule pt-3 text-sm">
                    <span className="flex items-baseline gap-3">
                      <span className="font-folio-display text-lg font-semibold tabular-nums">{p.id}</span>
                      <span className="text-mute">{t(p.label)}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium transition-colors group-hover:text-signal">
                      {t("View")}
                      <ArrowUpRight
                        className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
