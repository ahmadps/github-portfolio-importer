import { useLanguage } from "./LanguageProvider";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const ease = [0.22, 1, 0.36, 1] as const;
const greetings = [
  { text: "Hello", lang: "en" },
  { text: "Bonjour", lang: "fr" },
  { text: "Hola", lang: "es" },
  { text: "Ciao", lang: "it" },
  { text: "مرحباً", lang: "ar" },
] as const;

export function GreetingBubble() {
  const { t, language } = useLanguage();
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce !== false) return;
    // A short introduction stays button-free and stops within five seconds.
    let step = 0;
    const timer = setInterval(() => {
      step += 1;
      setIndex(step);
      if (step === greetings.length) clearInterval(timer);
    }, 800);
    return () => clearInterval(timer);
  }, [reduce]);

  const greeting = reduce || index === 0 || index >= greetings.length
    ? { text: t("Hello"), lang: language }
    : greetings[index] ?? { text: t("Hello"), lang: language };

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 0.8, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 1, ease }}
      style={{ transformOrigin: "0% 100%" }}
      className="relative z-10 shrink-0"
    >
      <p className="sr-only">{t("Hello, and welcome to my portfolio.")}</p>
      <div
        aria-hidden="true"
        data-testid="welcome-bubble"
        className="relative flex h-14 min-w-36 items-center justify-center rounded-[1.75rem] rounded-bl-md bg-ink px-6 text-paper shadow-[0_1px_0_0_var(--rule)] sm:h-16 sm:min-w-44"
      >
        <motion.span
          key={greeting.text}
          lang={greeting.lang}
          dir={greeting.lang === "ar" ? "rtl" : "ltr"}
          initial={reduce || index === 0 ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15 }}
          className="font-folio-display text-2xl font-semibold tracking-tight sm:text-3xl"
        >
          {greeting.text}<span className="text-signal">.</span>
        </motion.span>
        <span className="absolute -bottom-2 left-3 size-4 rotate-45 rounded-[3px] bg-ink" />
      </div>
    </motion.div>
  );
}
