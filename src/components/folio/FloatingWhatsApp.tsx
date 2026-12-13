import { BsWhatsapp } from "react-icons/bs";
import { profile } from "../../data/portfolio";
import { useLanguage } from "./LanguageProvider";

export function FloatingWhatsApp() {
  const { t } = useLanguage();

  return (
    <a
      href={profile.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("Chat on WhatsApp")}
      title={t("Chat on WhatsApp")}
      className="fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-[max(1.5rem,env(safe-area-inset-right))] z-50 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink motion-reduce:transition-none motion-reduce:hover:scale-100"
    >
      <BsWhatsapp className="size-7" aria-hidden="true" />
    </a>
  );
}