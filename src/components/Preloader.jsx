import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader({ onComplete }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence onExitComplete={() => onComplete?.()}>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          aria-label="Loading BABU Dental Clinic"
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-white"
        >
          <motion.img
            src="/BABU%20Dental%20Clinic%20favicon.png"
            alt="BABU Dental Clinic"
            animate={{ scale: [0.94, 1.06, 0.94] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="h-20 w-20 object-contain sm:h-24 sm:w-24"
          />
          <p className="mt-4 text-base font-bold tracking-[0.14em] text-[#111827] uppercase sm:text-lg">
            Babu Dental Clinic
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
