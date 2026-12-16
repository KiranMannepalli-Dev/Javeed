import { motion } from "framer-motion";
import HeroToothVisual from "./HeroToothVisual";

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
        <div className="relative flex flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-r from-[#D8ECFF] via-[#EDF6FF] to-[#FFFFFF] px-4 pt-5 pb-0 sm:px-10 sm:pt-11 lg:h-[550px] lg:px-14 lg:pt-12 xl:h-[600px]">
          {/* Subtle decorative radial glow */}
          <div className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#60A5FA]/20 blur-3xl" />

          {/* Mobile Full-Length Dentist Visual (touches bottom edge, in front of headline) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center lg:hidden">
            <img
              src="/Professional%20Dentist%20Portrait%20Cutout.png"
              alt="Professional dentist portrait"
              draggable={false}
              className="h-[395px] w-auto object-contain object-bottom sm:h-[465px]"
            />
          </div>

          {/* Giant Display Headline (behind PNG, at top of Hero section) */}
          <div className="@container relative z-10 w-full pt-4 sm:pt-7">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-display w-full origin-bottom scale-y-[1.45] text-center text-[12.2cqw] leading-[0.86] font-extrabold tracking-[0.01em] whitespace-nowrap uppercase select-none"
            >
              <span className="bg-gradient-to-r from-[#2563EB] via-[#2563EB] to-[#1D4ED8] bg-clip-text text-transparent">
                EVERY SMILE MATTERS
              </span>
            </motion.h1>
          </div>

          {/* 2-Column Hero Content (sits in front of the headline & PNG) */}
          <div className="relative z-30 mt-32 grid grid-cols-1 items-end gap-4 sm:mt-40 sm:gap-8 lg:z-20 lg:mt-0 lg:grid-cols-12 lg:gap-4">
            {/* Left Column: Intro Card, Hours & CTA */}
            <motion.div
              initial={{ opacity: 0, x: -28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="order-2 relative z-10 flex flex-col items-start pb-5 sm:pb-8 lg:order-1 lg:col-span-5 lg:pb-10 xl:pb-12"
            >
              {/* Frosted White Info Pill */}
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25 }}
                className="max-w-[235px] rounded-2xl border border-white/80 bg-white/85 px-3.5 py-2.5 shadow-[0_12px_32px_-8px_rgba(59,130,246,0.12)] backdrop-blur-md sm:max-w-[310px] sm:px-6 sm:py-5"
              >
                <p className="text-[11.5px] leading-[1.45] font-normal text-[#1F2937] sm:text-[14px] sm:leading-[1.6]">
                  Our skilled dentists use advanced technology to offer complete
                  care in a comfortable and friendly environment.
                </p>
              </motion.div>

              {/* Clinic Hours */}
              <div className="mt-3 space-y-0.5 rounded-xl bg-white/80 px-3 py-2 backdrop-blur-sm sm:mt-6 sm:space-y-1 lg:rounded-none lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
                <p className="text-[11px] font-medium text-[#374151] sm:text-[14px]">
                  We&apos;re Open
                </p>
                <p className="text-[12.5px] font-bold tracking-tight text-[#111827] sm:text-[15px]">
                  Mon – Sat: 9:00 AM – 9:00 PM
                </p>
                <p className="text-[11px] font-medium text-[#374151] sm:text-[13px]">
                  Sunday: 9:00 AM – 2:00 PM
                </p>
              </div>

              {/* Primary CTA Button */}
              <motion.button
                type="button"
                onClick={onBookClick}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group mt-3 inline-flex cursor-pointer items-center gap-4 rounded-full bg-[#DF4D1B] px-5 py-2.5 text-[11px] font-semibold tracking-[0.04em] text-white shadow-[0_12px_26px_-6px_rgba(223,77,27,0.48)] transition-colors hover:bg-[#C94112] sm:mt-5 sm:px-7 sm:py-3.5 sm:text-[13px]"
              >
                <span>BOOK APPOINTMENT</span>
              </motion.button>
            </motion.div>
          </div>

          {/* Desktop Dentist Visual (anchored bottom-right so it never pushes the CTA down) */}
          <div className="pointer-events-none relative z-20 hidden lg:block">
            <div className="lg:absolute lg:right-6 lg:bottom-0 xl:right-12">
              <HeroToothVisual />
            </div>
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
