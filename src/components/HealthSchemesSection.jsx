import { motion } from "framer-motion";

const SCHEME_CARDS = [
  {
    logoUrl:
      "https://play-lh.googleusercontent.com/GiU8R8_vmZPMAbnLkrk3hHqLN4KXBJ9fEtcMw5JrurgNY0ttDthReAlhtdQzk2B9vR7ZTpQ3YqBSeavIbFHDFJU=w240-h480-rw",
    title: "Dr. N.T.R. Vaidya Seva",
    bg: "bg-[#D8ECFF]",
    subtitle: "EHS · WJHS · Health Security",
  },
  {
    logoUrl:
      "https://en.wikipedia.org/wiki/Special:FilePath/Andhra_Pradesh_State_Road_Transport_Corporation_logo.png",
    title: "APSRTC Employees",
    bg: "bg-[#FAF7F0]",
    subtitle: "Staff · Family · Retirees",
  },
  {
    logoUrl:
      "https://play-lh.googleusercontent.com/VP6j0o48NCkUcon8Lp1AAxTayzDf_FKIp4j6jmrfqv_2QyulociF4rNSoF8T7safLZgTj6BzkouyVFfP5xPMWqw",
    title: "Police Personnel",
    bg: "bg-[#D8F3EC]",
    subtitle: "FREE DENTAL TREATMENT",
    highlight: true,
  },
  {
    logoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Emblem_of_Andhra_Pradesh.svg/1280px-Emblem_of_Andhra_Pradesh.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail",
    title: "Electricity Dept.",
    bg: "bg-[#EDF6FF]",
    subtitle: "APSPDCL · AP Transco",
  },
];

export default function HealthSchemesSection({ onBookClick }) {
  return (
    <section id="schemes" className="w-full bg-white py-3.5 sm:py-8">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Top Header Row */}
        <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <span className="inline-block rounded-full bg-[#F8020C] px-4 py-1 text-[11px] font-semibold tracking-wider text-white uppercase">
              FREE DENTAL TREATMENT
            </span>
            <h2 className="mt-3 text-4xl leading-[1.12] font-normal tracking-tight text-[#9CA3AF] sm:text-5xl lg:text-[52px]">
              Health Cards &amp;{" "}
              <span className="font-medium text-[#111827]">
                Empaneled Schemes
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end"
          >
            <p className="text-[15px] leading-[1.65] text-[#374151] lg:text-right">
              Authorized dental care for government employees, police
              personnel, pensioners, and their families at{" "}
              <strong className="font-bold text-[#111827]">
                BABU Dental Clinic
              </strong>
              .
            </p>
            <button
              type="button"
              onClick={() => onBookClick?.("General Dental Checkup")}
              className="cursor-pointer rounded-full bg-[#DF4D1B] px-7 py-3 text-xs font-semibold tracking-wider text-white shadow-md shadow-[#DF4D1B]/25 transition hover:bg-[#C94112]"
            >
              BOOK APPOINTMENT
            </button>
          </motion.div>
        </div>

        {/* 4 Scheme Cards: 2-2 Grid on Mobile, 4 Columns on Desktop */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-7 sm:gap-5 lg:grid-cols-4">
          {SCHEME_CARDS.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className={`flex flex-col items-center justify-center rounded-xl ${card.bg} p-4 text-center shadow-xs transition-shadow hover:shadow-md sm:p-6`}
            >
              {/* Prominent Round Logo */}
              <motion.div
                whileHover={{ scale: 1.07, rotate: 2 }}
                transition={{ type: "spring", stiffness: 280, damping: 18 }}
                className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-white p-2 shadow-sm sm:h-36 sm:w-36"
              >
                <img
                  src={card.logoUrl}
                  alt={card.title}
                  className="h-full w-full object-contain"
                />
              </motion.div>

              <h3 className="mt-3 text-sm leading-snug font-semibold text-[#111827] sm:mt-4 sm:text-lg">
                {card.title}
              </h3>

              <span
                className={`mt-2 inline-block rounded-full px-3 py-1 text-[10px] font-semibold shadow-2xs sm:text-[11px] ${
                  card.highlight
                    ? "bg-[#F8020C] text-white"
                    : "bg-white text-[#111827]"
                }`}
              >
                {card.subtitle}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
