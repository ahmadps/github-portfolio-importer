import { ArrowUpRight } from "lucide-react";
import { profile } from "../../data/portfolio";
import { Reveal, SectionLabel } from "./Reveal";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-16 border-t border-rule">
      <div className="mx-auto grid max-w-[90rem] gap-10 px-5 py-20 md:px-10 md:py-32 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <SectionLabel>Experience</SectionLabel>
          <h2 className="mt-4 font-folio-display text-5xl font-semibold leading-none tracking-[-0.03em] md:text-6xl">
            Professional history
          </h2>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6">
          <p className="max-w-xl font-folio-body text-lg leading-relaxed text-pretty">
            My full career timeline, roles and education live in my résumé. It is the single source of truth
            for where I have worked and what I have shipped.
          </p>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="group mt-8 inline-flex items-center gap-2 border-b border-ink pb-1 text-base font-medium transition-colors hover:border-signal hover:text-signal"
          >
            Read the résumé
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
