import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "HOME", to: "/" },
  { label: "ABOUT", to: "/about" },
  { label: "OUR TREATMENTS", to: "/treatments" },
  { label: "OUR CLINICS", to: "/clinics" },
  { label: "CONTACT US", to: "/contact" },
];

export default function Navbar({ onBookClick }) {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-[1380px] items-center justify-between px-5 py-4 sm:px-8 lg:py-5">
        {/* Brand Logo (scaled visually without expanding navbar height) */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group flex h-10 items-center sm:h-12"
        >
          <img
            src="/BABU%20Dental%20Clinic%20Logo%20(5).png"
            alt="BABU Dental Clinic"
            className="h-9 w-auto origin-left scale-[1.25] object-contain transition-transform duration-200 group-hover:scale-[1.3] sm:h-12 sm:scale-[1.55] sm:group-hover:scale-[1.6]"
          />
        </Link>

        {/* Right-Aligned Navigation + CTA + Mobile Toggle */}
        <div className="flex items-center gap-6 lg:gap-8">
          <nav className="hidden items-center gap-7 lg:flex xl:gap-8">
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.to;
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`relative py-1 text-[13px] font-medium tracking-[0.04em] transition-colors ${isActive
                    ? "text-[#DF4D1B]"
                    : "text-[#374151] hover:text-[#DF4D1B]"
                    }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute -bottom-1 left-0 right-0 mx-auto h-[2px] w-4 rounded-full bg-[#DF4D1B]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <motion.button
            type="button"
            onClick={onBookClick}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="group hidden cursor-pointer items-center gap-3 rounded-full bg-[#DF4D1B] px-6 py-3 text-[13px] font-semibold tracking-[0.04em] text-white shadow-[0_10px_24px_-6px_rgba(223,77,27,0.45)] transition-colors hover:bg-[#C94112] sm:inline-flex"
          >
            <span>BOOK APPOINTMENT</span>
          </motion.button>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-slate-100 bg-white lg:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {NAV_LINKS.map((item) => {
                const isActive = pathname === item.to;
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${isActive
                      ? "bg-[#DF4D1B]/10 text-[#DF4D1B]"
                      : "text-slate-700 hover:bg-slate-50"
                      }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookClick();
                }}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#DF4D1B] px-5 py-3 text-xs font-semibold tracking-wider text-white"
              >
                <span>BOOK APPOINTMENT</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
