export type Language = "en" | "ar";

const middleEastTimeZones = new Set([
  "Asia/Gaza", "Asia/Hebron", "Asia/Jerusalem", "Asia/Tel_Aviv", "Asia/Amman",
  "Asia/Beirut", "Asia/Damascus", "Asia/Baghdad", "Asia/Kuwait", "Asia/Riyadh",
  "Asia/Bahrain", "Asia/Qatar", "Asia/Dubai", "Asia/Muscat", "Asia/Aden",
  "Asia/Tehran", "Asia/Istanbul", "Europe/Istanbul", "Africa/Cairo",
]);

/** Device hints, not verified physical location; explicit visitor choice always wins. */
export function detectLanguage(saved: string | undefined, languages: readonly string[], timeZone: string): Language {
  if (saved === "en" || saved === "ar") return saved;
  if (middleEastTimeZones.has(timeZone) || languages[0]?.toLowerCase().split("-")[0] === "ar") return "ar";
  return "en";
}

export const arabic: Record<string, string> = {
  "Ahmad Lubbad": "أحمد لباد",
  "Digital Product Designer & Frontend Engineer": "مصمم منتجات رقمية ومهندس واجهات أمامية",
  "Work": "الأعمال", "Expertise": "الخبرات", "About": "نبذة عني", "Contact": "تواصل معي",
  "Primary": "التنقل الرئيسي", "Let's talk": "لنتحدث", "Available for new projects": "متاح لمشاريع جديدة",
  "Digital product": "منتجات رقمية", "designer": "مصمم", "frontend engineer": "مهندس واجهات أمامية",
  "I'm Ahmad Lubbad. My background spans multimedia, UX/UI design, visual communication and frontend development, so I design products and build them too.": "أنا أحمد لباد. تجمع خبرتي بين الوسائط المتعددة وتصميم تجربة المستخدم والواجهات والتواصل البصري وتطوير الواجهات الأمامية، لذا أصمم المنتجات وأطورها أيضاً.",
  "View selected work": "شاهد أعمالي المختارة", "Start a conversation": "ابدأ محادثة", "Welcome": "أهلاً بك",
  "Hello, and welcome to my portfolio.": "مرحباً، وأهلاً بك في معرض أعمالي.",
  "Skip to selected work": "انتقل إلى الأعمال المختارة", "Selected work": "أعمال مختارة",
  "Interfaces,": "واجهات،", "designed with intent.": "بتصميم هادف.", "More on Dribbble": "المزيد على Dribbble",
  "Web interface": "واجهة ويب", "View": "عرض", "Design and code, one practice.": "التصميم والبرمجة، ممارسة متكاملة.",
  "Beautiful designs": "تصاميم جميلة", "Creating elegant designs suited for your needs following core design theory.": "تصاميم أنيقة تناسب احتياجاتك وتستند إلى مبادئ التصميم الأساسية.",
  "Code your dream project": "حوّل مشروع أحلامك إلى واقع", "Do you have an idea for your next great website? Let's make it a reality.": "هل لديك فكرة لموقعك القادم؟ لنحوّلها إلى واقع.",
  "Consulting": "استشارات", "Are you interested in feedback for your current project? I can give you tips and tricks to level it up.": "هل ترغب في ملاحظات حول مشروعك الحالي؟ أقدم لك إرشادات وأفكاراً للارتقاء به.",
  "UX/UI design": "تصميم تجربة المستخدم والواجهات", "Visual communication": "التواصل البصري",
  "Design feedback": "مراجعة التصميم", "Product guidance": "إرشاد المنتج", "Experience": "الخبرة",
  "Professional history": "مسيرتي المهنية", "Want the full story of where I have worked and what I have shipped? Send me a message and I will walk you through it.": "هل ترغب في معرفة المزيد عن خبراتي والمشاريع التي أنجزتها؟ أرسل لي رسالة وسأشاركك التفاصيل.",
  "I design digital products and build them, so the thinking never gets lost between a mockup and the browser.": "أصمم المنتجات الرقمية وأطورها، حتى تبقى الفكرة واضحة من النموذج الأولي إلى المتصفح.",
  "Multimedia": "الوسائط المتعددة", "Frontend development": "تطوير الواجهات الأمامية",
  "Let's make something worth shipping.": "لنصنع معاً شيئاً يستحق الإطلاق.",
  "Your name": "اسمك", "Your email": "بريدك الإلكتروني", "Message": "الرسالة",
  "Tell me about your project": "أخبرني عن مشروعك", "Send message": "إرسال الرسالة",
  "Please enter your name": "يرجى إدخال اسمك", "Please enter a valid email": "يرجى إدخال بريد إلكتروني صحيح",
  "Please write a message": "يرجى كتابة رسالة", "Please check the form": "يرجى مراجعة البيانات",
};
