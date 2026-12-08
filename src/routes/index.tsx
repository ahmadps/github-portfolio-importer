import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BsFillMoonStarsFill } from "react-icons/bs";
import { AiFillLinkedin, AiFillBehanceSquare } from "react-icons/ai";
import { Typewriter } from "../components/Typewriter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ahmad Portfolio" },
      { name: "description", content: "Ahmad's portfolio — UI/UX design and UI development." },
      { property: "og:title", content: "Ahmad Portfolio" },
      { property: "og:description", content: "Ahmad's portfolio — UI/UX design and UI development." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const services = [
  { img: "/design.png", title: "Beautiful Designs", text: "Creating elegant designs suited for your needs following core design theory." },
  { img: "/code.png", title: "Code your dream project", text: "Do you have an idea for your next great website? Let's make it a reality." },
  { img: "/consulting.png", title: "Consulting", text: "Are you interested in feedback for your current project? I can give you tips and tricks to level it up." },
];
const works = ["/web1.png", "/web2.png", "/web3.png", "/web4.png", "/web5.png", "/web6.png"];
const hello = ["Welcome", "مرحباً"];
const offer = ["UI/UX desgin", "UI development"];

function Index() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className={darkMode ? "dark" : ""}>
      <main className="bg-white px-10 md:px-20 lg:px-40 dark:bg-gray-900">
        <section className="min-h-screen">
          <nav className="py-10 mb-12 flex flex-wrap gap-4 justify-between">
            <h1 className="text-xl font-burtons dark:text-white">developed-by-ahmad</h1>
            <ul className="flex items-center">
              <li><span className="pr-3 text-sm font-medium dark:text-white">Dark mode</span></li>
              <li>
                <button type="button" aria-label="Toggle dark mode" onClick={() => setDarkMode(!darkMode)}
                  className="transition ease-in-out delay-100 hover:-translate-y-1 hover:scale-110 duration-300 cursor-pointer text-2xl dark:text-white">
                  <BsFillMoonStarsFill />
                </button>
              </li>
              <li className="transition ease-in-out delay-100 hover:-translate-y-1 hover:scale-110 duration-300">
                <a className="bg-linear-to-r from-cyan-500 to-teal-500 text-white px-4 py-2 rounded-md ml-8"
                  href="https://docs.google.com/document/d/1tEzQbPZ7CwBUly1ZLmgEiwIMHcj7fUCm/edit?usp=sharing&ouid=113908934160457996007&rtpof=true&sd=true">
                  Resume Download
                </a>
              </li>
            </ul>
          </nav>
          <div className="text-center p-5">
            <h3 className="text-2xl py-2 md:text-3xl dark:text-white">Let's Start</h3>
            <p className="text-md pt-10 text-red-500 font-bold md:text-xl max-w-lg mx-auto">
              <Typewriter words={hello} typeSpeed={70} delaySpeed={1500} />
            </p>
          </div>
          <div className="relative mx-auto bg-linear-to-b from-teal-500 rounded-full w-80 h-80 mt-20 overflow-hidden md:h-96 md:w-96">
            <img src="/dev-ed-wave.png" alt="Ahmad" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="text-5xl flex justify-center gap-16 py-5 mt-5 text-gray-600 dark:text-gray-300">
            <a href="https://www.linkedin.com/in/ahmad-lubbad/" aria-label="LinkedIn"><AiFillLinkedin /></a>
            <a href="https://dribbble.com/Ahmadkuoo" aria-label="Dribbble"><AiFillBehanceSquare /></a>
          </div>
        </section>

        <section>
          <div className="text-center pt-9">
            <h3 className="text-3xl py-1 dark:text-white">Services I offer</h3>
            <p className="text-md py-2 leading-8 dark:text-white">
              <span className="text-teal-500 text-2xl">
                <Typewriter words={offer} typeSpeed={100} deleteSpeed={50} delaySpeed={1500} />
              </span>
            </p>
          </div>
          <div className="lg:flex gap-10">
            {services.map((s) => (
              <div key={s.title} className="text-center shadow-xl p-10 rounded-xl my-10 dark:bg-white">
                <img src={s.img} alt="" width={100} height={100} loading="lazy" className="mx-auto" />
                <h3 className="text-lg font-medium pt-8 pb-2">{s.title}</h3>
                <p className="py-2">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="pb-10">
          <h3 className="text-3xl py-1 dark:text-white text-center">Portfolio</h3>
          <div className="flex flex-col gap-10 py-10 lg:flex-row lg:flex-wrap">
            {works.map((w, i) => (
              <div key={w} className="basis-1/3 flex-1">
                <img src={w} alt={`Portfolio project ${i + 1}`} loading="lazy" className="rounded-lg w-full h-auto" />
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
