import { useLanguage } from "./LanguageProvider";
import { useState } from "react";
import { z } from "zod";
import { Send } from "lucide-react";

const TO = "ahmedlubbad@outlook.com";
const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  message: z.string().trim().min(1, "Please write a message").max(2000),
});

const field =
  "w-full border-b border-on-signal/40 bg-transparent py-3 text-lg text-on-signal placeholder:text-on-signal/60 focus:border-on-signal focus:outline-hidden";

export function ContactForm() {
  const { t } = useLanguage();
  const [error, setError] = useState("");
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const r = schema.safeParse(Object.fromEntries(fd));
    if (!r.success) return setError(t(r.error.issues[0]?.message ?? "Please check the form"));
    setError("");
    const { name, email, message } = r.data;
    const subject = encodeURIComponent(`Project enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${TO}?subject=${subject}&body=${body}`;
  };
  return (
    <form onSubmit={onSubmit} noValidate className="mt-16 grid max-w-3xl gap-6">
      <div className="grid gap-6 md:grid-cols-2">
        <label className="block">
          <span className="sr-only">{t("Your name")}</span>
          <input name="name" placeholder={t("Your name")} maxLength={100} className={field} />
        </label>
        <label className="block">
          <span className="sr-only">{t("Your email")}</span>
          <input name="email" type="email" dir="ltr" placeholder={t("Your email")} maxLength={255} className={field} />
        </label>
      </div>
      <label className="block">
        <span className="sr-only">{t("Message")}</span>
        <textarea name="message" rows={4} placeholder={t("Tell me about your project")} maxLength={2000} className={`${field} resize-none`} />
      </label>
      {error && <p role="alert" className="text-sm font-medium">{error}</p>}
      <button
        type="submit"
        className="inline-flex w-fit items-center gap-2 rounded-full bg-on-signal px-6 py-3.5 text-sm font-medium text-signal transition-transform duration-300 hover:-translate-y-0.5"
      >
        Send message <Send className="size-4" aria-hidden="true" />
      </button>
    </form>
  );
}
