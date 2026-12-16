import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Home, Phone } from "lucide-react";

export default function NotFoundPage({ onBookClick }) {
  return (
    <section className="w-full py-6 sm:py-12">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col items-center overflow-hidden rounded-xl bg-gradient-to-r from-[#D8ECFF] via-[#EDF6FF] to-[#FAF7F0] px-6 py-14 text-center shadow-[0_12px_40px_-12px_rgba(37,99,235,0.12)] sm:px-12 sm:py-20"
        >
          <div className="pointer-events-none absolute -top-20 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#60A5FA]/20 blur-3xl" />

          <img
            src="/BABU%20Dental%20Clinic%20favicon.png"
            alt="BABU Dental Clinic"
            className="relative z-10 h-14 w-14 object-contain sm:h-16 sm:w-16"
          />

          <h1 className="font-display relative z-10 mt-4 bg-gradient-to-r from-[#2563EB] via-[#2563EB] to-[#1D4ED8] bg-clip-text text-[clamp(4.5rem,16vw,9.5rem)] leading-[0.88] font-extrabold tracking-tight text-transparent select-none">
            404
          </h1>

          <h2 className="relative z-10 mt-3 text-xl font-bold tracking-tight text-[#111827] sm:text-3xl">
            Page Not Found
          </h2>

          <p className="relative z-10 mt-2.5 max-w-md text-xs leading-relaxed text-[#374151] sm:text-[15px]">
            The page you&apos;re looking for may have moved or doesn&apos;t exist.
            Let&apos;s get you back to{" "}
            <strong className="font-semibold text-[#111827]">
              BABU Dental Clinic, Kandukur
            </strong>
            .
          </p>

          <div className="relative z-10 mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 text-xs font-semibold tracking-wide text-white shadow-[0_10px_24px_-6px_rgba(37,99,235,0.45)] transition-colors hover:bg-[#1D4ED8] sm:text-[13px]"
            >
              <Home className="h-4 w-4" />
              <span>BACK TO HOME</span>
            </Link>

            <button
              type="button"
              onClick={() => onBookClick?.()}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#DF4D1B] px-6 py-3 text-xs font-semibold tracking-wide text-white shadow-[0_10px_24px_-6px_rgba(223,77,27,0.45)] transition-colors hover:bg-[#C94112] sm:text-[13px]"
            >
              <Calendar className="h-4 w-4" />
              <span>BOOK APPOINTMENT</span>
            </button>

            <a
              href="tel:+919515548719"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-semibold text-[#111827] shadow-xs transition hover:bg-slate-50 sm:text-[13px]"
            >
              <Phone className="h-4 w-4 text-[#2563EB]" />
              <span>+91 95155 48719</span>
            </a>
          </div>

          <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-[#4B5563]">
            <Link to="/treatments" className="inline-flex items-center gap-1 hover:text-[#2563EB]">
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Our Treatments</span>
            </Link>
            <span>·</span>
            <Link to="/clinics" className="hover:text-[#2563EB]">
              Our Clinics
            </Link>
            <span>·</span>
            <Link to="/contact" className="hover:text-[#2563EB]">
              Contact Us
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
