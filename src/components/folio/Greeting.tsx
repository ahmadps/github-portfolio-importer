import { useLanguage } from "./LanguageProvider";
import { motion, useReducedMotion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

export function GreetingBubble() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();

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
        className="relative flex h-14 min-w-36 items-center justify-center rounded-[1.75rem] rounded-bl-md bg-ink px-6 text-paper shadow-[0_1px_0_0_var(--rule)] sm:h-16 sm:min-w-44"
      >
        <span className="font-folio-display text-2xl font-semibold tracking-tight sm:text-3xl">
          {t("Hello")}<span className="text-signal">.</span>
        </span>
        <span className="absolute -bottom-2 left-3 size-4 rotate-45 rounded-[3px] bg-ink" />
      </div>
    </motion.div>
  );
}
