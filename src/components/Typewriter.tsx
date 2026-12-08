import { useEffect, useState } from "react";

type Props = { words: string[]; typeSpeed?: number; deleteSpeed?: number; delaySpeed?: number };

export function Typewriter({ words, typeSpeed = 70, deleteSpeed = 50, delaySpeed = 1500 }: Props) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (still) return;
    const word = words[index % words.length] ?? "";
    let t: ReturnType<typeof setTimeout>;
    if (!deleting && text === word) t = setTimeout(() => setDeleting(true), delaySpeed);
    else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => i + 1);
      return;
    } else
      t = setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? deleteSpeed : typeSpeed,
      );
    return () => clearTimeout(t);
  }, [text, deleting, index, still, words, typeSpeed, deleteSpeed, delaySpeed]);

  if (still) return <span>{words[0]}</span>;
  return (
    <span aria-label={words.join(", ")}>
      <span aria-hidden="true">{text}</span>
      <span aria-hidden="true" className="animate-pulse">_</span>
    </span>
  );
}
