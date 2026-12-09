import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const greetings = [
  { text: "Hello", lang: "en", dir: "ltr" },
  { text: "مرحباً", lang: "ar", dir: "rtl" },
  { text: "Hola", lang: "es", dir: "ltr" },
  { text: "Bonjour", lang: "fr", dir: "ltr" },
  { text: "Merhaba", lang: "tr", dir: "ltr" },
  { text: "Ciao", lang: "it", dir: "ltr" },
] as const;

const ease = [0.22, 1, 0.36, 1] as const;

export function GreetingBubble() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % greetings.length), 2400);
    return () => window.clearInterval(id);
  }, [reduce]);

  const current = greetings[index];

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 0.8, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 1, ease }}
      style={{ transformOrigin: "0% 100%" }}
      className="absolute right-4 top-4 z-10 sm:right-8 sm:top-8"
    >
      <p className="sr-only">Hello, and welcome to my portfolio.</p>
      <div
        aria-hidden="true"
        className="relative flex h-14 min-w-36 items-center justify-center rounded-[1.75rem] rounded-bl-md bg-paper px-6 text-ink shadow-[0_1px_0_0_var(--rule)] sm:h-16 sm:min-w-44"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={current.text}
            lang={current.lang}
            dir={current.dir}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35, ease }}
            className="font-folio-display text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            {current.text}
            <span className="text-signal">.</span>
          </motion.span>
        </AnimatePresence>
        <span className="absolute -bottom-2 left-3 size-4 rotate-45 rounded-[3px] bg-paper" />
      </div>
    </motion.div>
  );
}

export function WavingFigure({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className="w-[120%] max-w-none translate-y-[6%]"
      style={{ transformOrigin: "50% 100%" }}
      animate={reduce ? undefined : { rotate: [0, -2.5, 2, -2.5, 1.5, 0] }}
      transition={{ duration: 1.8, delay: 1.2, ease: "easeInOut", repeat: Infinity, repeatDelay: 3.2 }}
    >
      {children}
    </motion.div>
  );
}
