import { useLanguage } from "./LanguageProvider";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";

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
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % greetings.length), 2400);
    return () => window.clearInterval(id);
  }, [reduce, paused]);

  const current = greetings[index] ?? greetings[0];

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 0.8, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 1, ease }}
      style={{ transformOrigin: "0% 100%" }}
      className="relative z-10 flex flex-col items-center gap-5 py-12"
    >
      <p className="sr-only">{t("Hello, and welcome to my portfolio.")}</p>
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
      {!reduce && <button type="button" onClick={() => setPaused(!paused)} aria-label={t(paused ? "Resume greetings" : "Pause greetings")} className="rounded-full border border-rule p-2 text-mute transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal">
        {paused ? <Play className="size-3" aria-hidden="true" /> : <Pause className="size-3" aria-hidden="true" />}
      </button>}
    </motion.div>
  );
}
