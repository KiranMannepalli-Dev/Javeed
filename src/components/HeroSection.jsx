import { motion } from "framer-motion";
import HeroToothVisual from "./HeroToothVisual";
import AnimatedCounter from "./AnimatedCounter";

const HERO_STATS = [
  { value: 150, suffix: "+", padZero: false, label: "Expert Dentists" },
  { value: 20, suffix: "+", padZero: false, label: "Dental Clinics across UK" },
  { value: 3, suffix: "+", padZero: true, label: "Countries presence" },
];

const MARQUEE_ITEMS = [
  "Braces",
  "Babu Dental",
  "Dentist",
  "Dentures",
  "Implants",
  "Whitening",
];

export default function HeroSection({ onBookClick }) {
  return (
    <section id="home" className="w-full pt-1">
      {/* Main Rounded Hero Card */}
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="relative flex flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-r from-[#D8ECFF] via-[#EDF6FF] to-[#FFFFFF] px-4 pt-5 pb-0 sm:px-10 sm:pt-11 lg:min-h-[550px] lg:px-14 lg:pt-12 xl:min-h-[600px]">
          {/* Subtle decorative radial glow */}
          <div className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#60A5FA]/15 blur-3xl" />

          {/* Giant Display Headline */}
          <div className="@container relative z-10 w-full pt-4 sm:pt-7">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-display w-full origin-bottom scale-y-[1.45] text-center text-[12.2cqw] leading-[0.86] font-extrabold tracking-[0.01em] whitespace-nowrap uppercase select-none"
            >
              <span className="bg-gradient-to-r from-[#BFDBFE] via-[#60A5FA] to-[#2563EB] bg-clip-text text-transparent">
                EVERY SMILE MATTERS
              </span>
            </motion.h1>
          </div>

          {/* 3-Column Hero Content (sits in front of the headline) */}
          <div className="relative z-20 mt-2 grid grid-cols-1 items-end gap-4 sm:mt-4 sm:gap-8 lg:-mt-12 xl:-mt-16 lg:grid-cols-12 lg:gap-4">
            {/* Left Column: Intro Card, Hours & CTA */}
            <motion.div
              initial={{ opacity: 0, x: -28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="order-2 relative z-10 flex flex-col items-start lg:order-1 lg:col-span-4 lg:pb-14"
            >
              {/* Frosted White Info Pill */}
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25 }}
                className="max-w-[310px] rounded-2xl border border-white/80 bg-white/85 px-4 py-3.5 shadow-[0_12px_32px_-8px_rgba(59,130,246,0.12)] backdrop-blur-md sm:px-6 sm:py-5"
              >
                <p className="text-[12.5px] leading-[1.55] font-normal text-[#1F2937] sm:text-[14px] sm:leading-[1.6]">
                  Our skilled dentists use advanced technology to offer complete
                  care in a comfortable and friendly environment.
                </p>
              </motion.div>

              {/* Clinic Hours */}
              <div className="mt-4 space-y-0.5 sm:mt-8 sm:space-y-1">
                <p className="text-xs font-medium text-[#374151] sm:text-[14px]">
                  We&apos;re Open
                </p>
                <p className="text-[13.5px] font-bold tracking-tight text-[#111827] sm:text-[15px]">
                  Mon – Sat: 9:00 AM – 9:00 PM
                </p>
                <p className="text-xs font-medium text-[#374151] sm:text-[13px]">
                  Sunday: 9:00 AM – 2:00 PM
                </p>
              </div>

              {/* Primary CTA Button */}
              <motion.button
                type="button"
                onClick={onBookClick}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group mt-4 inline-flex cursor-pointer items-center gap-4 rounded-full bg-[#DF4D1B] px-6 py-3 text-xs font-semibold tracking-[0.04em] text-white shadow-[0_12px_26px_-6px_rgba(223,77,27,0.48)] transition-colors hover:bg-[#C94112] sm:mt-6 sm:px-7 sm:py-3.5 sm:text-[13px]"
              >
                <span>BOOK APPOINTMENT</span>
              </motion.button>
            </motion.div>

            {/* Center Column: Friendly Dentist Visual */}
            <div className="order-1 relative z-20 flex justify-center self-end lg:order-2 lg:col-span-5">
              <HeroToothVisual />
            </div>

            {/* Right Column: Animated Stats */}
            <motion.div
              initial={{ opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="order-3 grid grid-cols-3 gap-3 pb-4 sm:gap-4 sm:pb-6 lg:col-span-3 lg:flex lg:flex-col lg:items-start lg:gap-8 lg:pl-8 lg:pb-14"
            >
              {HERO_STATS.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + idx * 0.12 }}
                  className="flex flex-col"
                >
                  <span className="text-2xl font-bold tracking-tight text-[#DF4D1B] sm:text-[34px]">
                    <AnimatedCounter
                      to={stat.value}
                      suffix={stat.suffix}
                      padZero={stat.padZero}
                    />
                  </span>
                  <span className="mt-0.5 text-[11px] font-medium text-[#374151] sm:text-[13px]">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Infinite Marquee Strip */}
      <div className="relative z-10 mt-2.5 w-full overflow-hidden bg-[#DCEEFF] py-2.5 sm:mt-4 sm:py-5">
        <div className="animate-marquee flex items-center">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (item, index) => (
              <div
                key={`${item}-${index}`}
                className="flex shrink-0 items-center"
              >
                <span className="font-playful px-5 text-2xl font-semibold tracking-tight text-[#111827] sm:px-8 sm:text-4xl lg:px-10 lg:text-[52px]">
                  {item}
                </span>
                <span className="font-playful text-xl font-semibold text-[#2563EB] sm:text-3xl lg:text-4xl">
                  +
                </span>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
