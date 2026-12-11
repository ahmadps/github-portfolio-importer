import { SiReact, SiNextdotjs, SiTailwindcss, SiJavascript, SiTypescript, SiFigma, SiVercel, SiHtml5, SiCss } from "react-icons/si";
import { useLanguage } from "./LanguageProvider";

const skills = [
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "Tailwind", icon: SiTailwindcss },
  { name: "JavaScript", icon: SiJavascript },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Figma", icon: SiFigma },
  { name: "Vercel", icon: SiVercel },
  { name: "HTML5", icon: SiHtml5 },
  { name: "CSS", icon: SiCss },
];

export function SkillsMarquee() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Tools I work with")} className="border-y border-rule py-6 md:py-8">
      <div className="mx-auto flex max-w-[90rem] items-center justify-between gap-4 px-5 md:px-10">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-mute">{t("Tools I work with")}</p>

      </div>
      <div dir="ltr" className="group mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
        <div className="animate-marquee flex w-max group-hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => <ul key={copy} aria-hidden={copy === 1 ? true : undefined} className="flex shrink-0 items-center gap-12 pe-12 md:gap-16 md:pe-16">
            {skills.map(({ name, icon: Icon }) => <li key={name} className="flex items-center gap-3 whitespace-nowrap font-folio-display text-xl font-medium text-mute transition-colors hover:text-signal md:text-2xl">
              <Icon aria-hidden="true" className="size-6" />{name}
            </li>)}
          </ul>)}
        </div>
      </div>
    </section>
  );
}