import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { BsFillMoonStarsFill, BsWhatsapp } from "react-icons/bs";
import { AiFillLinkedin, AiFillBehanceSquare } from "react-icons/ai";
import { FiPenTool, FiCode, FiMessageCircle, FiPause, FiPlay } from "react-icons/fi";
import {
  SiReact, SiNextdotjs, SiTailwindcss, SiJavascript, SiTypescript, SiFigma, SiVercel, SiHtml5, SiCss,
} from "react-icons/si";
import { Typewriter } from "../components/Typewriter";

export const Route = createFileRoute("/legacy")({
  head: () => ({
    meta: [
      { title: "Ahmad Portfolio" },
      { name: "description", content: "Ahmad's portfolio — software design and development." },
      { property: "og:title", content: "Ahmad Portfolio" },
      { property: "og:description", content: "Ahmad's portfolio — software design and development." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&display=swap" },
    ],
  }),
  component: Index,
});


const WHATSAPP_NUMBER = "972595033693";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I'm interested in your development services!")}`;

const services = [
  { icon: FiCode, img: "/code.png", title: "Code your dream project", text: "Do you have an idea for your next great website? Let's make it a reality.", span: "md:col-span-2 md:row-span-2" },
  { icon: FiPenTool, img: "/design.png", title: "Beautiful Designs", text: "Creating elegant designs suited for your needs following core design theory.", span: "" },
  { icon: FiMessageCircle, img: "/consulting.png", title: "Consulting", text: "Are you interested in feedback for your current project? I can give you tips and tricks to level it up.", span: "" },
];
const works = ["/web1.png", "/web2.png", "/web3.png", "/web4.png", "/web5.png", "/web6.png"];
const tech = [
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
  { name: "Tailwind", icon: SiTailwindcss, color: "#38BDF8" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "Figma", icon: SiFigma, color: "#F24E1E" },
  { name: "Vercel", icon: SiVercel, color: "#ffffff" },
  { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS", icon: SiCss, color: "#1572B6" },
];
const hello = ["Welcome", "مرحباً"];
const offer = ["Software design", "Software development"];

function Index() {
  const [darkMode, setDarkMode] = useState(true);
  const [marqueePaused, setMarqueePaused] = useState(false);
  const reduce = useReducedMotion();

  const fadeUp = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: "easeOut" as const },
  });
  const onScroll = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.6, delay, ease: "easeOut" as const },
  });

  return (
    <div className={darkMode ? "dark" : ""}>
      <main className="bg-white text-gray-900 dark:bg-gray-950 dark:text-white overflow-x-hidden">
        {/* Hero */}
        <section className="relative min-h-screen px-6 md:px-20 lg:px-40">
          <div aria-hidden="true" className="mesh-bg pointer-events-none absolute inset-0 opacity-60 dark:opacity-100" />
          <div className="relative">
            <nav className="py-6 mb-12">
              <div className="flex items-center justify-between gap-4">
                <h1 className="min-w-0 truncate text-lg sm:text-xl font-burtons">developed-by-ahmad</h1>
                <div className="flex shrink-0 items-center gap-3 sm:gap-6">
                  <button type="button" aria-label="Toggle dark mode" onClick={() => setDarkMode(!darkMode)}
                    className="flex items-center gap-2 transition hover:-translate-y-1 duration-300 cursor-pointer">
                    <span className="hidden sm:inline text-sm font-medium">Dark mode</span>
                    <BsFillMoonStarsFill className="text-2xl" />
                  </button>
                  <a className="bg-linear-to-r from-cyan-500 to-teal-500 text-white px-3 py-2 sm:px-4 rounded-md text-sm sm:text-base whitespace-nowrap transition hover:-translate-y-1 duration-300"
                    href="https://docs.google.com/document/d/1tEzQbPZ7CwBUly1ZLmgEiwIMHcj7fUCm/edit?usp=sharing&ouid=113908934160457996007&rtpof=true&sd=true">
                    <span className="sm:hidden">Resume</span><span className="hidden sm:inline">Resume Download</span>
                  </a>
                </div>
              </div>
              <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300 backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Available for new projects
              </span>
            </nav>

            <div className="text-center p-5 font-display">
              <motion.h2 {...fadeUp(0)} className="text-2xl md:text-3xl font-medium text-gray-600 dark:text-gray-300">Let's Start</motion.h2>
              <motion.p {...fadeUp(0.15)} className="pt-6 text-5xl md:text-7xl font-bold tracking-tight bg-linear-to-r from-teal-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent min-h-[1.2em]">
                <Typewriter words={hello} typeSpeed={70} delaySpeed={1500} />
              </motion.p>
              <motion.p {...fadeUp(0.3)} className="mt-4 text-lg md:text-xl text-gray-600 dark:text-gray-400">
                Software designer & developer
              </motion.p>
            </div>

            <motion.div {...fadeUp(0.45)} className="relative mx-auto bg-linear-to-b from-teal-500 rounded-full w-72 h-72 mt-12 overflow-hidden md:h-96 md:w-96 ring-1 ring-white/10 shadow-2xl shadow-teal-500/20">
              <img src="/dev-ed-wave.png" alt="Ahmad" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
            </motion.div>
            <motion.div {...fadeUp(0.6)} className="text-5xl flex justify-center gap-16 py-8 text-gray-600 dark:text-gray-300">
              <a href="https://www.linkedin.com/in/ahmad-lubbad/" aria-label="LinkedIn" className="transition hover:text-teal-400"><AiFillLinkedin /></a>
              <a href="https://dribbble.com/Ahmadkuoo" aria-label="Dribbble" className="transition hover:text-teal-400"><AiFillBehanceSquare /></a>
            </motion.div>
          </div>
        </section>

        {/* Tech marquee */}
        <section aria-label="Technologies I use" className="relative border-y border-gray-200 dark:border-white/10 py-8">
          <div className="group overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <ul className="animate-marquee flex w-max gap-16 group-hover:[animation-play-state:paused]"
              style={marqueePaused ? { animationPlayState: "paused" } : undefined}>
              {[...tech, ...tech].map((t, i) => (
                <li key={i} aria-hidden={i >= tech.length} className="flex items-center gap-3 text-2xl font-display font-medium text-gray-400 grayscale opacity-60 transition hover:grayscale-0 hover:opacity-100 hover:text-gray-900 dark:hover:text-white">
                  <t.icon style={{ color: t.color }} className="text-3xl" />
                  {t.name}
                </li>
              ))}
            </ul>
          </div>
          <button type="button" onClick={() => setMarqueePaused(!marqueePaused)}
            aria-label={marqueePaused ? "Play scrolling technologies" : "Pause scrolling technologies"}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-gray-300 dark:border-white/20 bg-white/80 dark:bg-gray-900/80 p-2 text-sm">
            {marqueePaused ? <FiPlay /> : <FiPause />}
          </button>
        </section>

        {/* Services bento */}
        <section className="px-6 md:px-20 lg:px-40 py-20">
          <motion.div {...onScroll()} className="text-center">
            <h3 className="text-3xl md:text-4xl font-display font-bold">Services I offer</h3>
            <p className="py-2 leading-8">
              <span className="text-teal-500 text-2xl"><Typewriter words={offer} typeSpeed={100} deleteSpeed={50} delaySpeed={1500} /></span>
            </p>
          </motion.div>
          <div className="mt-10 grid gap-6 md:grid-cols-3 md:auto-rows-[minmax(220px,auto)]">
            {services.map((s, i) => (
              <motion.div key={s.title} {...onScroll(i * 0.1)}
                className={`group relative rounded-2xl border border-gray-200 bg-white/60 p-8 backdrop-blur-xl shadow-lg transition duration-300 hover:-translate-y-1.5 hover:border-teal-400/70 hover:shadow-[0_0_30px_-5px_rgb(45_212_191/0.5)] dark:border-white/10 dark:bg-white/5 ${s.span}`}>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-teal-500 to-cyan-500 text-2xl text-white">
                  <s.icon />
                </div>
                <h4 className="mt-6 text-xl font-display font-bold">{s.title}</h4>
                <p className="mt-2 text-gray-600 dark:text-gray-400">{s.text}</p>
                {i === 0 && (
                  <img src={s.img} alt="" loading="lazy" width={160} height={160}
                    className="ml-auto mt-8 opacity-80 transition group-hover:scale-110 md:absolute md:bottom-6 md:right-6 md:mt-0" />
                )}
              </motion.div>
            ))}
          </div>
        </section>

        {/* Portfolio */}
        <section className="px-6 md:px-20 lg:px-40 pb-24">
          <motion.h3 {...onScroll()} className="text-3xl md:text-4xl font-display font-bold text-center">Portfolio</motion.h3>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {works.map((w, i) => (
              <motion.div key={w} {...onScroll((i % 3) * 0.1)} className="group relative overflow-hidden rounded-xl">
                <img src={w} alt={`Portfolio project ${i + 1}`} loading="lazy" className="w-full h-auto transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 flex items-end justify-center bg-linear-to-t from-black/70 via-black/10 to-transparent p-6 opacity-0 transition duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                  <a href={w} target="_blank" rel="noreferrer"
                    className="translate-y-3 rounded-full bg-white px-5 py-2 text-sm font-medium text-gray-900 transition duration-300 group-hover:translate-y-0 group-focus-within:translate-y-0">
                    View Case Study
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
        className="animate-wa-pulse fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-3xl text-white shadow-lg transition hover:scale-110">
        <BsWhatsapp />
      </a>
    </div>
  );
}
