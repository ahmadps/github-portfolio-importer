import { profile } from "../../data/portfolio";

const links = [
  { href: "#work", label: "Work" },
  { href: "#expertise", label: "Expertise" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper">
      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-6 px-5 md:px-10">
        <a href="#top" className="font-folio-display text-lg font-semibold tracking-tight">
          {profile.name}
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="link-underline pb-0.5 text-sm">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href={profile.resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-signal hover:text-on-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
        >
          Résumé
        </a>
      </div>
    </header>
  );
}
