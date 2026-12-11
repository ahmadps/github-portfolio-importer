import { useLanguage } from "./LanguageProvider";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { profile } from "../../data/portfolio";
import { GreetingBubble } from "./Greeting";

const ease = [0.22, 1, 0.36, 1] as const;

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={reduce ? false : { y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease },
  });

  return (
    <section id="top" className="mx-auto max-w-[90rem] px-5 pb-20 pt-10 md:px-10 md:pb-32 md:pt-16">
      <motion.p {...fade(0)} className="flex items-center gap-3 text-sm text-mute">
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-signal opacity-60 motion-reduce:hidden" />
          <span className="relative inline-flex size-2 rounded-full bg-signal" />
        </span>
        {t("Available for new projects")}
      </motion.p>

      <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-8">
      <h1 className="relative z-10 min-w-0 basis-full md:flex-1 md:basis-0 font-folio-display text-[clamp(3rem,8.6vw,9.25rem)] font-semibold leading-[0.92] tracking-[-0.04em] text-balance">
        <span className="sr-only">{t(profile.name)}: </span>
        <Line delay={0.1}>{t("Digital product")}</Line>
        <Line delay={0.2}>{t("designer")}</Line>
        <Line delay={0.3}>
          <span className="text-signal">&amp;</span> {t("frontend engineer")}
        </Line>
      </h1>
      <GreetingBubble />
      </div>

      <div className="mt-10">
        <div className="flex flex-col justify-end gap-10 lg:pb-4">
          <motion.p {...fade(0.5)} className="max-w-md font-folio-body text-lg leading-relaxed text-pretty">
            {t("I'm Ahmad Lubbad. My background spans multimedia, UX/UI design, visual communication and frontend development, so I design products and build them too.")}
          </motion.p>
          <motion.div {...fade(0.6)} className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3.5 text-sm font-medium text-on-signal transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            >
              {t("View selected work")}
              <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="link-underline inline-flex items-center gap-1.5 pb-0.5 text-sm font-medium"
            >
              {t("Start a conversation")}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
