export const profile = {
  name: "Ahmad Lubbad",
  role: "Digital Product Designer & Frontend Engineer",
  resumeUrl:
    "https://docs.google.com/document/d/1tEzQbPZ7CwBUly1ZLmgEiwIMHcj7fUCm/edit?usp=sharing&ouid=113908934160457996007&rtpof=true&sd=true",
  linkedin: "https://www.linkedin.com/in/ahmad-lubbad/",
  dribbble: "https://dribbble.com/Ahmadkuoo",
  whatsapp: `https://wa.me/972595033693?text=${encodeURIComponent("Hi, I'm interested in your development services!")}`,
} as const;

export type Project = {
  id: string;
  label: string;
  src: string;
  width: number;
  height: number;
  original: string;
  /** Tailwind grid placement on the 12-column desktop grid. */
  placement: string;
};

export const projects: Project[] = [
  { id: "01", label: "Web interface", src: "/work/web1", width: 2046, height: 1534, original: "/web1.png", placement: "lg:col-span-7" },
  { id: "02", label: "Web interface", src: "/work/web2", width: 2044, height: 1534, original: "/web2.png", placement: "lg:col-span-5 lg:mt-32" },
  { id: "03", label: "Web interface", src: "/work/web3", width: 1844, height: 1228, original: "/web3.png", placement: "lg:col-span-5" },
  { id: "04", label: "Web interface", src: "/work/web4", width: 1836, height: 1424, original: "/web4.png", placement: "lg:col-span-7 lg:mt-24" },
  { id: "05", label: "Web interface", src: "/work/web5", width: 1766, height: 1246, original: "/web5.png", placement: "lg:col-span-7" },
  { id: "06", label: "Web interface", src: "/work/web6", width: 1782, height: 1378, original: "/web6.png", placement: "lg:col-span-5 lg:mt-32" },
];

export const capabilities = [
  {
    title: "Beautiful designs",
    text: "Creating elegant designs suited for your needs following core design theory.",
    tags: ["UX/UI design", "Visual communication", "Figma"],
  },
  {
    title: "Code your dream project",
    text: "Do you have an idea for your next great website? Let's make it a reality.",
    tags: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5", "CSS", "Vercel"],
  },
  {
    title: "Consulting",
    text: "Are you interested in feedback for your current project? I can give you tips and tricks to level it up.",
    tags: ["Design feedback", "Product guidance"],
  },
] as const;
