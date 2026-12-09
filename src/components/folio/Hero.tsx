import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { profile } from "../../data/portfolio";
import { GreetingBubble, WavingFigure } from "./Greeting";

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
        Available for new projects
      </motion.p>

      <h1 className="relative z-10 mt-8 font-folio-display text-[clamp(3rem,8.6vw,9.25rem)] font-semibold leading-[0.92] tracking-[-0.04em] text-balance">
        <span className="sr-only">{profile.name}: </span>
        <Line delay={0.1}>Digital product</Line>
        <Line delay={0.2}>designer</Line>
        <Line delay={0.3}>
          <span className="text-signal">&amp;</span> frontend engineer
        </Line>
      </h1>

      <div className="mt-10 grid gap-12 lg:-mt-24 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col justify-end gap-10 lg:col-span-5 lg:pb-4">
          <motion.p {...fade(0.5)} className="max-w-md font-folio-body text-lg leading-relaxed text-pretty">
            I&apos;m {profile.name}. My background spans multimedia, UX/UI design, visual communication and
            frontend development, so I design products and build them too.
          </motion.p>
          <motion.div {...fade(0.6)} className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3.5 text-sm font-medium text-on-signal transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            >
              View selected work
              <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="link-underline inline-flex items-center gap-1.5 pb-0.5 text-sm font-medium"
            >
              Start a conversation
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        <motion.div
          {...fade(0.4)}
          className="relative flex aspect-[4/5] items-end justify-center overflow-hidden bg-signal sm:aspect-[5/4] lg:col-span-6 lg:col-start-7 lg:aspect-[4/5]"
        >
          <p className="absolute left-5 top-5 font-folio-display text-2xl font-medium text-on-signal">
            Welcome
          </p>
          <GreetingBubble />
          <WavingFigure>
            <img
              src="/work/portrait.webp"
              alt="Illustration of Ahmad waving hello"
              width={1000}
              height={750}
              fetchPriority="high"
              className="w-full"
            />
          </WavingFigure>
        </motion.div>
      </div>
    </section>
  );
}
