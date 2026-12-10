import { useLanguage } from "./LanguageProvider";
import { ArrowUpRight } from "lucide-react";
import { profile } from "../../data/portfolio";
import { Reveal } from "./Reveal";
import { ContactForm } from "./ContactForm";

const links = [
  { label: "WhatsApp", href: profile.whatsapp },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "Dribbble", href: profile.dribbble },
];

export function Contact() {
  const { t } = useLanguage();
  return (
    <section id="contact" className="scroll-mt-16 bg-signal text-on-signal">
      <div className="mx-auto max-w-[90rem] px-5 pb-10 pt-20 md:px-10 md:pt-32">
        <Reveal>
          <p className="font-folio-body text-xs font-medium uppercase tracking-[0.18em] text-on-signal/80">
            {t("Contact")}
          </p>
          <h2 className="mt-4 font-folio-display text-[clamp(3rem,9vw,9rem)] font-semibold leading-[0.92] tracking-[-0.04em] text-balance">
            {t("Let's make something worth shipping.")}
          </h2>
        </Reveal>

        <Reveal delay={0.05}>
          <ContactForm />
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mt-16 grid border-t border-on-signal/30 md:grid-cols-3">
            {links.map((l) => (
              <li key={t(l.label)} className="border-b border-on-signal/30 md:border-b-0 md:border-r md:last:border-r-0">
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between px-0 py-6 font-folio-display text-2xl font-medium transition-[padding] duration-500 hover:pl-3 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-on-signal md:px-6 md:first:pl-0"
                >
                  {t(l.label)}
                  <ArrowUpRight className="size-6 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <footer className="mt-20 flex flex-col justify-between gap-2 border-t border-on-signal/30 pt-6 text-sm text-on-signal/80 sm:flex-row">
          <p>{t(profile.name)}</p>
          <p>{t(profile.role)}</p>
        </footer>
      </div>
    </section>
  );
}
