import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Clock, MapPin, ShieldCheck } from "lucide-react";

const WELCOME_SEEN_KEY = "babu_dental_welcome_seen";

export default function WelcomePopup({ onBookClick, canOpen = true }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!canOpen) return;
    if (sessionStorage.getItem(WELCOME_SEEN_KEY)) return;

    const timer = setTimeout(() => {
      sessionStorage.setItem(WELCOME_SEEN_KEY, "1");
      setOpen(true);
    }, 350);

    return () => clearTimeout(timer);
  }, [canOpen]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const handleBook = () => {
    setOpen(false);
    onBookClick?.();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[55] flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-gradient-to-br from-[#D8ECFF] via-[#FAF7F0] to-[#D8F3EC] p-5 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              aria-label="Close welcome popup"
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-slate-600 shadow-xs transition hover:bg-white hover:text-[#F8020C]"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex items-center gap-2 rounded-full bg-[#F8020C] px-3.5 py-1 text-[11px] font-semibold tracking-wider text-white uppercase">
              <img
                src="/BABU%20Dental%20Clinic%20favicon.png"
                alt=""
                aria-hidden="true"
                className="h-4 w-4 rounded-full bg-white p-0.5 object-contain"
              />
              <span>BABU DENTAL CLINIC · KANDUKUR</span>
            </span>

            <h2 className="mt-4 text-2xl leading-snug font-semibold text-[#111827] sm:text-3xl">
              Every Smile Matters —{" "}
              <span className="text-[#2563EB]">Book Free Consultation</span>
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-[#374151]">
              Led by <span className="font-semibold">Dr. Sk.Javeed</span> (BDS
              &amp; MS Implantology) with 20+ years of clinical excellence.
            </p>

            <div className="mt-5 space-y-2.5 rounded-xl bg-white/90 p-4 text-[13px] text-[#111827] shadow-2xs">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                <p>
                  <span className="font-semibold text-[#F8020C]">
                    FREE DENTAL TREATMENT
                  </span>{" "}
                  for Police Personnel, Family Members &amp; Pensioners.
                  Empaneled with NTR Vaidya Seva, EHS, WJHS, APSRTC &amp;
                  APSPDCL / AP Transco.
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#2563EB]" />
                <p>Mon–Sat: 9:00 AM – 9:00 PM · Sun: 9:00 AM – 2:00 PM</p>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F8020C]" />
                <p>
                  1st Floor, Suresh Complex, Pamur Bus Stand Rd, Kandukur
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleBook}
                className="cursor-pointer rounded-full bg-[#F8020C] px-7 py-3 text-xs font-semibold tracking-wider text-white shadow-lg shadow-[#F8020C]/25 transition hover:bg-[#D9020B]"
              >
                BOOK APPOINTMENT
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="cursor-pointer rounded-full bg-white px-6 py-3 text-xs font-semibold tracking-wider text-[#111827] shadow-2xs transition hover:bg-slate-50"
              >
                MAYBE LATER
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
