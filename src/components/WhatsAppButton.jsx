import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Send, X } from "lucide-react";

function WhatsAppLogo({ className = "h-7 w-7" }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.004 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.256.592 4.458 1.716 6.4L3.2 28.8l6.548-1.716a12.74 12.74 0 0 0 6.256 1.636h.006c7.056 0 12.796-5.742 12.796-12.8 0-3.418-1.33-6.632-3.748-9.05-2.416-2.418-5.634-3.67-9.054-3.67Zm0 23.346h-.004a10.56 10.56 0 0 1-5.388-1.474l-.386-.23-3.886 1.018 1.038-3.788-.252-.4a10.54 10.54 0 0 1-1.618-5.672c0-5.826 4.742-10.568 10.572-10.568 2.822 0 5.476 1.1 7.47 3.096a10.498 10.498 0 0 1 3.094 7.474c-.002 5.828-4.744 10.544-10.64 10.544Zm5.796-7.91c-.318-.16-1.882-.928-2.172-1.034-.292-.106-.504-.16-.716.16-.212.318-.82 1.034-1.006 1.246-.186.212-.37.238-.688.08-.318-.16-1.342-.494-2.556-1.576-.944-.842-1.582-1.882-1.768-2.2-.186-.318-.02-.49.14-.648.144-.144.318-.37.476-.556.16-.186.212-.318.318-.53.106-.212.054-.398-.026-.556-.08-.16-.716-1.724-.982-2.36-.258-.62-.52-.536-.716-.546-.184-.01-.398-.01-.61-.01-.212 0-.556.08-.848.398-.292.318-1.112 1.086-1.112 2.65 0 1.562 1.138 3.072 1.298 3.284.16.212 2.24 3.42 5.426 4.796.758.328 1.35.524 1.812.67.76.242 1.452.208 2 .126.61-.09 1.882-.77 2.146-1.512.264-.742.264-1.378.186-1.512-.08-.132-.292-.212-.61-.37Z" />
    </svg>
  );
}

const WHATSAPP_NUMBER = "919515548719";

const QUICK_MESSAGES = [
  {
    label: "Book an Appointment",
    text: "Hi BABU Dental Clinic! I would like to book a dental appointment.",
  },
  {
    label: "Treatment & Cost Enquiry",
    text: "Hi BABU Dental Clinic! I'd like to know about treatment options and pricing.",
  },
  {
    label: "Urgent Dental Pain / Emergency",
    text: "Hi BABU Dental Clinic! I have a dental emergency and need urgent assistance.",
  },
  {
    label: "Clinic Timings & Directions",
    text: "Hi BABU Dental Clinic! Please share your Kandukur clinic timings and directions.",
  },
];

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function WhatsAppButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {/* Quick Auto-Message Popover */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.94 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-[calc(100vw-2.5rem)] max-w-[320px] overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between bg-[#075E54] px-4 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <img
                  src="/BABU%20Dental%20Clinic%20favicon.png"
                  alt=""
                  aria-hidden="true"
                  className="h-8 w-8 shrink-0 rounded-full bg-white p-0.5 object-contain"
                />
                <div>
                  <p className="text-sm font-semibold">BABU Dental Clinic</p>
                  <p className="text-[11px] text-emerald-100">
                    Tap a quick message to chat on WhatsApp
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close WhatsApp menu"
                onClick={() => setOpen(false)}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/15 transition hover:bg-white/25"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2 bg-[#FAF7F0] p-3.5">
              {QUICK_MESSAGES.map((item) => (
                <a
                  key={item.label}
                  href={buildWhatsAppUrl(item.text)}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between gap-2 rounded-xl bg-white px-3.5 py-2.5 text-xs font-medium text-[#111827] shadow-2xs transition hover:bg-[#D8F3EC] hover:text-[#0F4C42]"
                >
                  <span>{item.label}</span>
                  <Send className="h-3.5 w-3.5 shrink-0 text-[#25D366] transition-transform group-hover:translate-x-0.5" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Call Button */}
      <motion.a
        href={`tel:+${WHATSAPP_NUMBER}`}
        aria-label="Call BABU Dental Clinic (+91 95155 48719)"
        title="Call +91 95155 48719"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-[0_10px_28px_rgba(37,99,235,0.4)] transition-colors hover:bg-[#1D4ED8]"
      >
        <Phone className="h-6 w-6" />
      </motion.a>

      {/* Floating WhatsApp Trigger Button */}
      <motion.button
        type="button"
        aria-label="Chat on WhatsApp"
        onClick={() => setOpen((prev) => !prev)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.45)] transition-colors hover:bg-[#20BD5A]"
      >
        <span className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-[#25D366]/35" />
        {open ? (
          <X className="relative z-10 h-6 w-6" />
        ) : (
          <WhatsAppLogo className="relative z-10 h-8 w-8 text-white" />
        )}
      </motion.button>
    </div>
  );
}
