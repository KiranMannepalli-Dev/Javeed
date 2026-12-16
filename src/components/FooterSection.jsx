import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

const FOOTER_THEMES = {
  "/": {
    text: "from-[#2563EB] via-[#2563EB] to-[#1D4ED8]",
    card: "from-[#D8ECFF] via-[#EDF6FF] to-[#FFFFFF]",
  },
  "/about": {
    text: "from-[#0D9488] via-[#0D9488] to-[#0F766E]",
    card: "from-[#D8F3EC] via-[#ECF9F6] to-[#FFFFFF]",
  },
  "/treatments": {
    text: "from-[#2563EB] via-[#2563EB] to-[#1E40AF]",
    card: "from-[#FAF7F0] via-[#FCFBF7] to-[#FFFFFF]",
  },
  "/clinics": {
    text: "from-[#2563EB] via-[#2563EB] to-[#1D4ED8]",
    card: "from-[#D8ECFF] via-[#EDF6FF] to-[#FFFFFF]",
  },
  "/contact": {
    text: "from-[#0D9488] via-[#0D9488] to-[#115E59]",
    card: "from-[#D8F3EC] via-[#FAF7F0] to-[#FFFFFF]",
  },
  "/book-appointment": {
    text: "from-[#2563EB] via-[#2563EB] to-[#1D4ED8]",
    card: "from-[#FAF7F0] via-[#EDF6FF] to-[#FFFFFF]",
  },
};

const CURRENT_YEAR = new Date().getFullYear();

const TREATMENT_LINKS = [
  { label: "Dentures", treatment: "Dentures & Crowns" },
  { label: "Braces", treatment: "Braces & Clear Aligners" },
  { label: "Invisalign", treatment: "Braces & Clear Aligners" },
  { label: "Teeth Cleaning", treatment: "General Dental Checkup" },
  { label: "Teeth Whitening", treatment: "Teeth Whitening" },
  { label: "Root Canals", treatment: "Root Canal Treatment" },
  { label: "Implants", treatment: "Dental Implants" },
];

const OTHER_LINKS = [
  { label: "About us", to: "/about" },
  { label: "Book Appointment", to: "/book-appointment" },
  { label: "Our Treatments", to: "/treatments" },
  { label: "Our Clinics", to: "/clinics" },
  { label: "Contact us", to: "/contact" },
  { label: "Privacy & Policy", legal: "privacy" },
  { label: "Terms & Conditions", legal: "terms" },
];

const SOCIALS = [
  {
    name: "Facebook",
    short: "f",
    href: "https://www.facebook.com/profile.php?id=61597353837858",
  },
  {
    name: "Instagram",
    short: "◎",
    href: "https://www.instagram.com/babudentalclinic_kandukur/",
  },
];

export default function FooterSection({ onSelectTreatment, onOpenLegal }) {
  const { pathname } = useLocation();
  const theme = FOOTER_THEMES[pathname] || FOOTER_THEMES["/"];

  return (
    <footer id="contact" className="w-full overflow-hidden bg-white pb-4">
      {/* Static Oversized Display Text Connected to Footer */}
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="@container w-full overflow-hidden pt-7 select-none sm:pt-12"
        >
          <p
            className={`font-display w-full origin-bottom scale-y-[1.55] bg-gradient-to-r ${theme.text} bg-clip-text text-center text-[12.6cqw] leading-[0.84] font-extrabold tracking-[0.01em] whitespace-nowrap text-transparent uppercase`}
          >
            BABU DENTAL CLINIC
          </p>
        </motion.div>

        {/* Rounded Gradient Footer Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className={`rounded-xl bg-gradient-to-r ${theme.card} px-5 py-6 shadow-[0_12px_36px_-12px_rgba(37,99,235,0.12)] sm:px-10 sm:py-8 lg:px-14 lg:py-9`}
        >
          <div className="grid grid-cols-2 gap-x-4 gap-y-5 md:grid-cols-12 md:gap-8">
            {/* Left Column: Brand & Contact Info */}
            <div className="col-span-2 md:col-span-5">
              <Link to="/" className="inline-flex items-center">
                <img
                  src="/BABU%20Dental%20Clinic%20Logo%20(5).png"
                  alt="BABU Dental Clinic"
                  className="h-12 w-auto origin-left scale-105 object-contain sm:h-16 sm:scale-110"
                />
              </Link>

              <div className="mt-3 space-y-0.5 text-xs leading-relaxed text-[#374151] sm:mt-4 sm:text-[13px]">
                <p className="flex items-center gap-2 font-bold text-[#111827]">
                  <img
                    src="/BABU%20Dental%20Clinic%20favicon.png"
                    alt=""
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 object-contain"
                  />
                  <span>Babu Dental Clinic</span>
                </p>
                <p>1st Floor, Suresh Complex, Pamur, Bus Stand Rd,</p>
                <p>beside Reliance Smart Bazar, Kandukur, Andhra Pradesh 523105</p>
              </div>

              <div className="mt-3 space-y-1.5 text-xs text-[#374151] sm:mt-4 sm:space-y-2 sm:text-[13px]">
                <p>
                  Call us:{" "}
                  <a
                    href="tel:+919515548719"
                    className="font-semibold text-[#111827] transition-colors hover:text-[#DF4D1B]"
                  >
                    +91 95155 48719
                  </a>
                </p>
                <p>
                  Email us:{" "}
                  <a
                    href="mailto:babudentalclinicbydrjaveed@gmail.com"
                    className="font-semibold break-all text-[#111827] transition-colors hover:text-[#DF4D1B]"
                  >
                    babudentalclinicbydrjaveed@gmail.com
                  </a>
                </p>
                <p>
                  Clinic Hours:{" "}
                  <span className="font-semibold text-[#111827]">
                    Mon–Sat: 9:00 AM – 9:00 PM · Sun: 9:00 AM – 2:00 PM
                  </span>
                </p>
              </div>
            </div>

            {/* Middle Column: Available Treatments */}
            <div className="col-span-1 md:col-span-4">
              <h3 className="text-[13px] font-semibold text-[#111827] sm:text-[14px]">
                Available Treatments
              </h3>
              <ul className="mt-2.5 flex flex-col gap-2 text-xs text-[#374151] sm:mt-3 sm:gap-2.5 sm:text-[13px]">
                {TREATMENT_LINKS.map((item) => (
                  <li key={item.label} className="leading-5">
                    <button
                      type="button"
                      onClick={() => onSelectTreatment?.(item.treatment)}
                      className="inline-flex cursor-pointer items-center text-left leading-5 transition-colors hover:text-[#DF4D1B]"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column: Other Links */}
            <div className="col-span-1 md:col-span-3">
              <h3 className="text-[13px] font-semibold text-[#111827] sm:text-[14px]">
                Other
              </h3>
              <ul className="mt-2.5 flex flex-col gap-2 text-xs text-[#374151] sm:mt-3 sm:gap-2.5 sm:text-[13px]">
                {OTHER_LINKS.map((link) => (
                  <li key={link.label} className="leading-5">
                    {link.legal ? (
                      <button
                        type="button"
                        onClick={() => onOpenLegal?.(link.legal)}
                        className="inline-flex cursor-pointer items-center text-left leading-5 whitespace-nowrap transition-colors hover:text-[#DF4D1B]"
                      >
                        {link.label}
                      </button>
                    ) : (
                      <Link
                        to={link.to}
                        className="inline-flex items-center text-left leading-5 whitespace-nowrap transition-colors hover:text-[#DF4D1B]"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Bar: Copyright, Tekloria Credit & Social Pills */}
          <div className="mt-5 flex flex-col items-center justify-between gap-4 border-t border-slate-900/5 pt-4 sm:mt-7 sm:flex-row sm:pt-5">
            <p className="text-center text-[11px] font-medium tracking-wide text-[#374151] sm:text-left">
              © {CURRENT_YEAR}.{" "}
              <strong className="font-bold text-[#111827]">
                Babu Dental Clinic
              </strong>
              . ALL RIGHTS RESERVED
            </p>

            <div className="flex items-center gap-2.5 text-[11px] font-medium text-[#374151]">
              <span>Designed &amp; Developed By</span>
              <a
                href="https://www.tekloria.in"
                target="_blank"
                rel="noreferrer"
                aria-label="Tekloria"
                className="inline-flex items-center rounded-full bg-[#111827] px-2.5 py-1 shadow-xs transition-transform hover:scale-105"
              >
                <img
                  src="/images/tekloria-logo.png"
                  alt="Tekloria"
                  className="h-3.5 w-auto object-contain sm:h-4"
                />
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-end">
              {SOCIALS.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#374151] shadow-xs transition-shadow hover:shadow-md"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#DF4D1B] text-[10px] font-bold text-white">
                    {social.short}
                  </span>
                  <span>{social.name}</span>
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
