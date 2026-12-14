import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";

const BANNER_THEMES = {
  "/": {
    card: "from-white via-[#EDF6FF] to-[#D8ECFF]",
    accent: "text-[#2563EB]",
  },
  "/about": {
    card: "from-white via-[#ECF9F6] to-[#D8F3EC]",
    accent: "text-[#0D9488]",
  },
  "/treatments": {
    card: "from-white via-[#FCFBF7] to-[#FAF7F0]",
    accent: "text-[#2563EB]",
  },
  "/clinics": {
    card: "from-white via-[#EDF6FF] to-[#D8ECFF]",
    accent: "text-[#2563EB]",
  },
  "/contact": {
    card: "from-white via-[#FAF7F0] to-[#D8F3EC]",
    accent: "text-[#0D9488]",
  },
  "/book-appointment": {
    card: "from-white via-[#EDF6FF] to-[#FAF7F0]",
    accent: "text-[#2563EB]",
  },
};

export default function ConsultationBanner({ onBookClick }) {
  const { pathname } = useLocation();
  const theme = BANNER_THEMES[pathname] || BANNER_THEMES["/"];

  return (
    <section className="w-full overflow-x-clip bg-white pt-6 pb-3 sm:pt-14 sm:pb-6">
      <div className="relative mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className={`relative flex flex-row items-end justify-between gap-2 overflow-visible rounded-xl bg-gradient-to-r ${theme.card} px-4 pt-5 pb-0 sm:gap-6 sm:px-12 sm:pt-10 lg:px-16 lg:pt-10`}
        >
          {/* Left Content: Heading + CTA */}
          <div className="relative z-10 max-w-3xl pb-5 sm:pb-10 lg:pb-10">
            <h2 className="text-[22px] leading-[1.12] font-normal tracking-tight text-[#111827] sm:text-5xl lg:text-[64px]">
              Book{" "}
              <span className={`font-bold ${theme.accent}`}>
                Free Consultation
              </span>
            </h2>

            <motion.button
              type="button"
              onClick={onBookClick}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="group mt-3.5 inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#DF4D1B] px-5 py-2.5 text-[11px] font-semibold tracking-[0.05em] text-white shadow-[0_14px_28px_-6px_rgba(223,77,27,0.48)] transition-colors hover:bg-[#C94112] sm:mt-5 sm:px-7 sm:py-3.5 sm:text-[13px]"
            >
              <span>BOOK NOW</span>
            </motion.button>
          </div>

          {/* Right Mascot: Compact side-by-side on mobile, large pop-out on desktop */}
          <div className="relative z-20 -mt-7 shrink-0 self-end sm:-mt-28 lg:-mt-36">
            <motion.img
              src={encodeURI("/Glossy Tooth Mascot with Thumbs-Up.png")}
              alt="Glossy tooth mascot giving thumbs up"
              draggable={false}
              whileHover={{ scale: 1.04, y: -4 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="w-[125px] object-contain object-bottom drop-shadow-[0_20px_28px_rgba(37,99,235,0.24)] drop-shadow-[0_6px_12px_rgba(15,23,42,0.14)] select-none sm:w-[320px] lg:w-[370px]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
