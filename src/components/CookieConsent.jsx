import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie } from "lucide-react";
import { useToast } from "../hooks/useToast";

const STORAGE_KEY = "babu_dental_cookie_consent";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    let shouldShow = false;
    try {
      shouldShow = !localStorage.getItem(STORAGE_KEY);
    } catch {
      shouldShow = true;
    }
    if (!shouldShow) return;
    const timer = setTimeout(() => setVisible(true), 600);
    return () => clearTimeout(timer);
  }, []);

  const handleChoice = (choice) => {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // ignore storage errors
    }
    setVisible(false);
    showToast(
      choice === "accepted"
        ? "Cookies accepted. Thank you for visiting BABU Dental Clinic!"
        : "Optional cookies rejected. Only essential cookies are active.",
      "info"
    );
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-label="Cookie Policy"
          className="fixed right-5 bottom-24 left-5 z-50 max-w-md rounded-xl border border-slate-200/80 bg-[#FAF7F0]/95 p-5 shadow-2xl backdrop-blur-md sm:right-auto sm:bottom-6 sm:left-6"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D8ECFF] text-[#2563EB]">
              <Cookie className="h-4 w-4" />
            </div>
            <h3 className="text-base font-semibold text-[#111827]">
              Cookie Policy
            </h3>
          </div>

          <p className="mt-2.5 text-[13px] leading-relaxed text-[#374151]">
            We use essential cookies to improve your browsing experience and
            remember your appointment preferences at BABU Dental Clinic.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleChoice("accepted")}
              className="cursor-pointer rounded-full bg-[#DF4D1B] px-5 py-2 text-xs font-semibold tracking-wider text-white shadow-sm transition hover:bg-[#C94112]"
            >
              ACCEPT
            </button>
            <button
              type="button"
              onClick={() => handleChoice("rejected")}
              className="cursor-pointer rounded-full border border-slate-300 bg-white px-5 py-2 text-xs font-semibold tracking-wider text-[#111827] transition hover:bg-[#D8ECFF]"
            >
              REJECT
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
