import { motion } from "framer-motion";
import { Phone, MessageCircle, Globe, Star } from "lucide-react";
import BackgroundEffects from "@/components/BackgroundEffects";
import ParallaxLogo from "@/components/ParallaxLogo";
import TypingText from "@/components/TypingText";

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const spring = { type: "spring" as const, stiffness: 300, damping: 24 };
const stagger = 0.08;

const PHONE_DISPLAY = "+216 50 577 392";
const PHONE_TEL = "tel:+21650577392";
const WHATSAPP = "https://wa.me/21650577392";
const WEBSITE = "https://bonplanamazon.vercel.app/";
const FACEBOOK = "https://www.facebook.com/profile.php?id=61579405490874";
const GOOGLE_REVIEW = "https://search.google.com/local/writereview?placeid=ChIJecPSkSO14hIRRrY3nvRr6yA";

const services = [
  { label: "Authentiques", emoji: "✓" },
  { label: "Livraison TN", emoji: "🚚" },
  { label: "Paiement sécurisé", emoji: "🔒" },
];

const contacts = [
  { icon: Phone, label: "Téléphone", value: PHONE_DISPLAY, href: PHONE_TEL },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: PHONE_DISPLAY,
    href: WHATSAPP,
  },
  {
    icon: Globe,
    label: "Site web",
    value: "BonPlanAmazon.tn",
    href: WEBSITE,
  },
  {
    icon: Star,
    label: "Avis Google",
    value: "Laisser un avis",
    href: GOOGLE_REVIEW,
  },
];

const socials = [
  { icon: <FacebookIcon />, href: FACEBOOK, label: "Facebook" },
  { icon: <WhatsAppIcon />, href: WHATSAPP, label: "WhatsApp" },
  { icon: <Globe className="h-5 w-5" />, href: WEBSITE, label: "Website" },
  { icon: <Star className="h-5 w-5" />, href: GOOGLE_REVIEW, label: "Google Review" },
  { icon: <Phone className="h-5 w-5" />, href: PHONE_TEL, label: "Call" },
];

const Index = () => {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#e8ecf2] px-4 py-6">
      <BackgroundEffects variant="optic" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        className="relative z-10 w-full max-w-[380px]"
      >
        <div
          className="relative rounded-[2.35rem] p-[2px] shadow-[0_28px_70px_-18px_rgb(27_42_74/0.28),0_0_0_1px_rgb(27_42_74/0.08),0_-1px_0_rgb(255_255_255/0.5)_inset]"
          style={{
            background:
              "linear-gradient(155deg, #ffffff 0%, #f3f5f8 42%, #ffe8cc 72%, #e8ecf2 100%)",
          }}
        >
          <div className="rounded-[2.2rem] bg-[#1B2A4A] p-[3px] shadow-[inset_0_2px_8px_rgb(0_0_0/0.45)]">
            <div className="relative rounded-[2.05rem] bg-white p-1.5 shadow-[inset_0_0_0_1px_rgb(0_0_0/0.04)]">
              <div
                className="pointer-events-none absolute -right-6 -top-10 h-32 w-40 rounded-full opacity-[0.28] blur-3xl"
                style={{ background: "#FF9900" }}
              />
              <div className="relative z-[1] mx-auto mt-1.5 h-[5px] w-[72px] shrink-0 rounded-full bg-[#1B2A4A]/90" />

              <div className="optic-phone-card relative z-[1] mx-0.5 mb-1 mt-3 rounded-[1.4rem] border border-slate-200/90 bg-white px-4 pb-5 pt-4 shadow-[0_8px_32px_-12px_rgb(27_42_74/0.12)]">
              <motion.div
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, ...spring }}
                className="flex flex-col items-center"
              >
                <ParallaxLogo variant="brand" />

                <h1 className="mt-1.5 flex w-full max-w-full justify-center overflow-hidden px-1 text-center leading-tight">
                  <TypingText
                    text="BonPlanAmazon.tn"
                    className="font-display text-[0.95rem] font-extrabold tracking-tight text-[#1B2A4A] sm:text-[1.1rem]"
                    cursorClassName="typing-cursor-optic"
                  />
                </h1>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2, duration: 0.8 }}
                  className="font-opticDesc mx-auto mt-1.5 max-w-[19rem] text-center text-[0.72rem] font-semibold uppercase leading-snug tracking-[0.08em] text-[#1B2A4A]/75 sm:text-[0.8rem]"
                >
                  Vos produits Amazon, livrés en Tunisie
                </motion.p>
              </motion.div>

              <div className="mt-3.5 flex flex-wrap justify-center gap-2">
                {services.map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ delay: 1.4 + i * stagger, ...spring }}
                    whileHover={{ scale: 1.04, boxShadow: "0 6px 20px -8px hsl(36 100% 50% / 0.4)" }}
                    className="press-feedback flex cursor-default items-center gap-1.5 rounded-full border border-slate-200/90 bg-slate-50/90 px-3 py-1.5 text-xs font-medium text-[#1B2A4A] backdrop-blur-sm"
                  >
                    <span className="text-[#FF9900]">{s.emoji}</span>
                    {s.label}
                  </motion.div>
                ))}
              </div>

              <motion.a
                href={PHONE_TEL}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.8, ...spring }}
                className="press-feedback mt-6 flex w-full items-center justify-center gap-2 rounded-2xl border border-[#1B2A4A] bg-[#1B2A4A] py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-[0_8px_28px_-10px_rgb(27_42_74/0.4),0_0_0_1px_rgb(0_0_0/0.06)] transition-[color,background-color,transform] hover:bg-[#243556]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#FF9900]" />
                + Ajouter contact
              </motion.a>

              <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                <motion.a
                  href={PHONE_TEL}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 2.0, ...spring }}
                  whileHover={{ scale: 1.15 }}
                  className="press-feedback flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#1B2A4A] shadow-sm"
                  aria-label="Call"
                >
                  <Phone className="h-4 w-4" />
                </motion.a>
                <motion.a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 2.05, ...spring }}
                  whileHover={{ scale: 1.15 }}
                  className="press-feedback flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-emerald-700 shadow-sm"
                  aria-label="WhatsApp"
                >
                  <WhatsAppIcon />
                </motion.a>
                <motion.a
                  href={WEBSITE}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 2.1, ...spring }}
                  whileHover={{ scale: 1.15 }}
                  className="press-feedback flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#1B2A4A] shadow-sm"
                  aria-label="Website"
                >
                  <Globe className="h-4 w-4" />
                </motion.a>
                <motion.a
                  href={FACEBOOK}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 2.12, ...spring }}
                  whileHover={{ scale: 1.15 }}
                  className="press-feedback flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#1877F2] shadow-sm"
                  aria-label="Facebook"
                >
                  <FacebookIcon />
                </motion.a>
                <motion.a
                  href={GOOGLE_REVIEW}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 2.18, ...spring }}
                  whileHover={{ scale: 1.15 }}
                  className="press-feedback flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#FF9900] shadow-sm"
                  aria-label="Google Review"
                >
                  <Star className="h-4 w-4" />
                </motion.a>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                {contacts.map((c, i) => (
                  <motion.a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 2.2 + i * stagger, ...spring }}
                    className="press-feedback flex items-center gap-3 rounded-xl border-y border-r border-slate-200/90 border-l-[3px] border-l-[#FF9900] bg-slate-50/90 p-3 transition-all hover:border-slate-300 hover:bg-white"
                    style={{ animationDelay: `${2.2 + i * 0.15}s` }}
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1B2A4A]/10">
                      <c.icon className="h-4 w-4 text-[#1B2A4A]" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                        {c.label}
                      </p>
                      <p className="truncate font-mono text-xs font-medium text-[#1B2A4A]">{c.value}</p>
                    </div>
                  </motion.a>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap justify-center gap-3 pb-2">
                {socials.map((s, i) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    aria-label={s.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.6 + i * stagger, ...spring }}
                    whileHover={{
                      scale: 1.12,
                      boxShadow: "0 10px 28px -10px hsl(36 100% 50% / 0.4)",
                    }}
                    whileTap={{ scale: 0.9 }}
                    className="press-feedback flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#1B2A4A] shadow-sm transition-colors hover:border-[#FF9900]/50 hover:text-[#1B2A4A]"
                  >
                    {s.icon}
                  </motion.a>
                ))}
              </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Index;
