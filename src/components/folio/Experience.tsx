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
            I bring together multimedia, UX/UI design, visual communication and frontend development
            to carry digital products from visual direction through to implementation.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
