import { motion } from "framer-motion";
import {
  ShieldCheck,
  Sparkles,
  HeartHandshake,
  Cpu,
} from "lucide-react";
import AnimatedCounter from "../components/AnimatedCounter";
import TeamSection from "../components/TeamSection";
import ConsultationBanner from "../components/ConsultationBanner";

const ABOUT_STATS = [
  { value: 20, suffix: "+", label: "Years of Clinical Excellence" },
  { value: 100, suffix: "K+", label: "Happy Smiles Restored" },
  { value: 99, suffix: "%", label: "Patient Comfort Rating" },
];

const CORE_VALUES = [
  {
    icon: Cpu,
    title: "Digital 3D Precision",
    desc: "Intraoral 3D scanners and low-radiation digital X-rays for faster, ultra-accurate diagnostics.",
    bg: "bg-[#D8ECFF]",
  },
  {
    icon: HeartHandshake,
    title: "Compassionate & Gentle",
    desc: "Anxiety-free dental suites designed to make children, adults, and seniors feel completely at ease.",
    bg: "bg-[#FAF7F0]",
  },
  {
    icon: ShieldCheck,
    title: "7-Step Sterilization",
    desc: "Hospital-grade Class-B autoclave protocols and sealed single-use instruments for every patient.",
    bg: "bg-[#D8F3EC]",
  },
  {
    icon: Sparkles,
    title: "Transparent Care Plans",
    desc: "Clear treatment walkthroughs and upfront pricing with zero hidden surprises.",
    bg: "bg-[#EDF6FF]",
  },
];

export default function AboutPage({ onBookClick }) {
  return (
    <div className="w-full bg-white">
      {/* About Hero Banner */}
      <section className="w-full pt-1">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#D8F3EC] via-[#ECF9F6] to-[#FFFFFF] px-5 py-6 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="pointer-events-none absolute -top-24 right-12 h-72 w-72 rounded-full bg-[#60A5FA]/15 blur-3xl" />

            {/* Giant Condensed Display Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-display flex items-center gap-3 text-[clamp(2.2rem,10vw,6.8rem)] leading-[0.92] font-extrabold tracking-[0.01em] uppercase sm:gap-4"
            >
              <img
                src="/BABU%20Dental%20Clinic%20favicon.png"
                alt="BABU Dental Clinic"
                className="h-10 w-10 shrink-0 object-contain sm:h-16 sm:w-16"
              />
              <span className="bg-gradient-to-r from-[#0D9488] via-[#0D9488] to-[#0F766E] bg-clip-text text-transparent">
                ABOUT BABU DENTAL
              </span>
            </motion.h1>

            {/* Two-column summary + stats */}
            <div className="mt-3 grid grid-cols-1 items-end gap-5 sm:mt-6 sm:gap-8 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="lg:col-span-6"
              >
                <p className="max-w-xl text-[13px] leading-[1.6] text-[#374151] sm:text-base sm:leading-[1.7]">
                  Founded with a mission to make world-class dentistry calm,
                  accessible, and deeply personal,{" "}
                  <span className="font-bold text-[#111827]">
                    BABU Dental Clinic
                  </span>{" "}
                  brings together specialists in orthodontics, implants,
                  endodontics, and cosmetic smile design under one roof.
                </p>

                <motion.button
                  type="button"
                  onClick={() => onBookClick?.()}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="group mt-4 inline-flex cursor-pointer items-center gap-4 rounded-full bg-[#F8020C] px-6 py-3 text-xs font-semibold tracking-[0.04em] text-white shadow-[0_12px_26px_-6px_rgba(223,77,27,0.45)] transition-colors hover:bg-[#D9020B] sm:mt-6 sm:px-7 sm:py-3.5 sm:text-[13px]"
                >
                  <span>BOOK A VISIT</span>
                </motion.button>
              </motion.div>

              <div className="grid grid-cols-3 gap-2.5 sm:gap-4 lg:col-span-6 lg:pl-8">
                {ABOUT_STATS.map((stat, idx) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.25 + idx * 0.1 }}
                    className="rounded-xl border border-white/80 bg-white/80 p-3 shadow-xs backdrop-blur-sm sm:p-5"
                  >
                    <span className="text-xl font-bold text-[#F8020C] sm:text-3xl">
                      <AnimatedCounter to={stat.value} suffix={stat.suffix} />
                    </span>
                    <p className="mt-1 text-[10.5px] leading-snug font-medium text-[#374151] sm:text-xs">
                      {stat.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story & Core Values */}
      <section className="w-full py-5 sm:py-12 lg:py-14">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-5 sm:gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Clinic Image Card */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-xl bg-slate-100 lg:col-span-5"
            >
              <img
                src="/images/about-consultation-suite.webp"
                alt="Babu Dental Clinic modern consultation suite"
                className="h-[190px] w-full object-cover sm:h-[440px]"
              />
            </motion.div>

            {/* Right Values Grid */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55 }}
              >
                <h2 className="flex items-center gap-2.5 text-2xl leading-[1.15] font-normal tracking-tight text-[#9CA3AF] sm:gap-3 sm:text-4xl lg:text-[44px]">
                  <img
                    src="/BABU%20Dental%20Clinic%20favicon.png"
                    alt="BABU Dental Clinic"
                    className="h-7 w-7 shrink-0 object-contain sm:h-10 sm:w-10"
                  />
                  <span>
                    Why Patients Choose{" "}
                    <span className="font-bold text-[#111827]">
                      Babu Dental
                    </span>
                  </span>
                </h2>
                <p className="mt-2 max-w-2xl text-[13px] leading-[1.6] text-[#374151] sm:mt-3 sm:text-[15px] sm:leading-[1.7]">
                  Every detail of our clinic—from painless diagnostics to warm,
                  unhurried consultations—is built around your comfort and
                  long-term oral health.
                </p>
              </motion.div>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-7 sm:gap-4">
                {CORE_VALUES.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.5, delay: idx * 0.08 }}
                      whileHover={{ y: -4 }}
                      className={`rounded-xl ${item.bg} p-3.5 transition-shadow hover:shadow-md sm:p-6`}
                    >
                      <div className="flex items-center gap-2 sm:gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#F8020C] shadow-xs sm:h-10 sm:w-10">
                          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                        </div>
                        <h3 className="text-[13px] leading-snug font-semibold text-[#111827] sm:text-lg">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-[11.5px] leading-snug text-[#374151] sm:mt-2.5 sm:text-[13px] sm:leading-relaxed">
                        {item.desc}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Owner / Founder Section: Dr. SK. Javeed */}
      <section className="w-full py-3.5 sm:py-8">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 items-center gap-4 rounded-xl bg-gradient-to-r from-[#D8ECFF] via-[#EDF6FF] to-[#FAF7F0] p-4 sm:gap-8 sm:p-10 lg:grid-cols-12"
          >
            <div className="flex items-end justify-center overflow-hidden rounded-xl bg-white pt-3 shadow-sm lg:col-span-5">
              <img
                src="/Professional%20Dentist%20Portrait%20Cutout.png"
                alt="Dr. Sk.Javeed — BDS, M.S Implantology(Italy) · FGCOI(Europe) FAAD(Germany)"
                className="h-[190px] w-full object-contain object-bottom sm:h-[360px]"
              />
            </div>

            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-[#F8020C] px-3.5 py-1 text-[10px] font-semibold tracking-wider text-white uppercase sm:px-4 sm:text-[11px]">
                FOUNDER &amp; CHIEF DENTIST
              </span>
              <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-[#111827] sm:mt-3 sm:text-4xl">
                Dr. Sk.Javeed
              </h2>
              <p className="mt-0.5 text-sm font-semibold leading-snug text-[#2563EB] sm:mt-1 sm:text-base">
                BDS, M.S Implantology(Italy)
                <br />
                FGCOI(Europe) FAAD(Germany)
              </p>
              <p className="mt-2.5 text-[13px] leading-[1.6] text-[#374151] sm:mt-4 sm:text-[15px] sm:leading-[1.7]">
                With over 20 years of dedicated clinical excellence, Dr. SK.
                Javeed leads{" "}
                <strong className="font-bold text-[#111827]">
                  BABU Dental Clinic
                </strong>{" "}
                in Kandukur with a focus on
                painless dental implants, precision root canal care, and warm,
                transparent patient relationships.
              </p>

              <div className="mt-3.5 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
                {[
                  "BDS Qualified",
                  "Implantology Specialist",
                  "20+ Years Experience",
                ].map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#111827] shadow-2xs sm:px-4 sm:py-1.5 sm:text-xs"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onBookClick?.()}
                className="mt-4 cursor-pointer rounded-full bg-[#F8020C] px-6 py-3 text-xs font-semibold tracking-wider text-white shadow-md shadow-[#F8020C]/25 transition hover:bg-[#D9020B] sm:mt-6 sm:px-7 sm:py-3.5"
              >
                BOOK APPOINTMENT
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Expert Team & Consultation CTA */}
      <TeamSection />
      <ConsultationBanner onBookClick={() => onBookClick?.()} />
    </div>
  );
}
