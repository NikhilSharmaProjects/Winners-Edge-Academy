import { SITE } from "@/lib/site-data";
import { ChevronRight, MessageCircle } from "lucide-react";
import { motion } from "motion/react";

export function WhatsAppFab() {
  const message =
    "Hello Winners Edge Academy, I am interested in learning more about your courses. Please share details.";

  return (
    <motion.a
      href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ opacity: 0, y: 16, scale: 0.95 }}
      animate={{ opacity: 1, y: [0, -3, 0], scale: 1 }}
      transition={{ duration: 0.8, y: { repeat: Infinity, duration: 3, ease: "easeInOut" } }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-3 rounded-full bg-[#25D366] text-white shadow-2xl px-4 py-3 hover:shadow-[0_18px_40px_rgba(37,211,102,0.35)]"
    >
      <span className="size-11 rounded-full bg-white/15 grid place-items-center shrink-0">
        <MessageCircle className="size-6" />
      </span>
      <span className="hidden sm:flex flex-col items-start leading-tight pr-1">
        <span className="text-[10px] uppercase tracking-[0.25em] text-white/75">WhatsApp</span>
        <span className="text-sm font-bold">Quick enquiry</span>
      </span>
      <ChevronRight className="size-4 hidden sm:block" />
      <span className="sr-only">WhatsApp</span>
    </motion.a>
  );
}
