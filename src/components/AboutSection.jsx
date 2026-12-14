import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const VISION_SLIDES = [
  {
    title: "Our Vision",
    prefix: "At ",
    brand: "Babu Dental",
    text: ", our vision is to blend advanced technology with compassionate care to create a welcoming space. We aim to inspire confident, healthy smiles through innovation and personalized treatment.",
  },
  {
    title: "Our Mission",
    prefix: "",
    brand: "",
    text: "We are committed to painless, transparent, and precision-driven dentistry—empowering every patient with tailored care plans, gentle specialists, and long-term oral wellness.",
  },
  {
    title: "Our Promise",
    prefix: "From routine preventive checkups to complete smile makeovers, ",
    brand: "Babu Dental",
    text: " ensures clinical excellence, strict hygiene, and a calm, friendly experience at every visit.",
  },
];

const PHOTOS = {
  clinicBright: "/images/about-clinic-bright.webp",
  smilingPatientYoung: "/images/about-patient-young.webp",
  smilingPatientSenior: "/images/about-patient-senior.webp",
  clinicSuite: "/images/about-clinic-suite.webp",
};

export default function AboutSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % VISION_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const current = VISION_SLIDES[activeSlide];

  return (
    <section id="about" className="w-full bg-white py-3.5 sm:py-8">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Top Header Row */}
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-12">
          {/* Left Heading */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <h2 className="flex items-center gap-2.5 text-3xl leading-[1.12] font-normal tracking-tight text-[#9CA3AF] sm:gap-3.5 sm:text-5xl lg:text-[54px]">
              <img
                src="/BABU%20Dental%20Clinic%20favicon.png"
                alt="BABU Dental Clinic"
                className="h-8 w-8 shrink-0 object-contain sm:h-11 sm:w-11"
              />
              <span>
                About{" "}
                <span className="font-bold text-[#111827]">Babu Dental</span>
              </span>
            </h2>
          </motion.div>

          {/* Right Vision Carousel */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.65,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5 lg:col-start-8"
          >
            <div className="min-h-[96px] sm:min-h-[126px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <p className="text-xs font-semibold tracking-wide text-[#DF4D1B] sm:text-sm">
                    {current.title}
                  </p>
                  <p className="mt-2 text-[13px] leading-[1.6] text-[#374151] sm:mt-3 sm:text-[15px] sm:leading-[1.7]">
                    {current.prefix}
                    {current.brand && (
                      <strong className="font-bold text-[#111827]">
                        {current.brand}
                      </strong>
                    )}
                    {current.text}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Interactive Pagination Dots */}
            <div className="mt-3 flex items-center gap-2 sm:mt-5">
              {VISION_SLIDES.map((slide, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={slide.title}
                    type="button"
                    aria-label={`Show ${slide.title}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${isActive
                      ? "w-6 bg-[#DF4D1B]"
                      : "w-2 bg-[#F3D2C5] hover:bg-[#DF4D1B]/50"
                      }`}
                  />
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Asymmetric Bento Photo Grid */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:mt-6 sm:gap-6 lg:mt-8 lg:grid-cols-12 lg:gap-7">
          {/* Left Column */}
          <div className="flex flex-col gap-3 sm:gap-6 lg:col-span-6">
            {/* Top-Left Wide Clinic Card */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="group relative h-[115px] overflow-hidden rounded-xl bg-slate-100 shadow-sm sm:h-[245px]"
            >
              <img
                src={PHOTOS.clinicBright}
                alt="Modern bright dental clinic interior"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
            </motion.div>

            {/* Bottom-Left Sub-Row: Pill Tags + Senior Patient Portrait */}
            <div className="grid grid-cols-12 items-start gap-4">
              {/* Left Gutter with Blue & Vertical Peach Pills */}
              <div className="col-span-4 flex h-full flex-col items-end justify-between py-2 sm:col-span-4">
                <motion.span
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -2, scale: 1.04 }}
                  transition={{ duration: 0.45 }}
                  className="inline-flex items-center justify-center rounded-full bg-[#DCEEFF] px-3 py-1.5 text-[11px] font-medium whitespace-nowrap text-[#1E3A8A] shadow-xs sm:px-5 sm:py-2.5 sm:text-[13px]"
                >
                  Dental Care
                </motion.span>

                <motion.div
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ x: -3 }}
                  transition={{ duration: 0.45, delay: 0.1 }}
                  className="mt-4 flex items-center justify-end sm:mt-16"
                >
                  <span
                    style={{ writingMode: "vertical-rl" }}
                    className="rotate-180 rounded-full bg-[#D8F3EC] px-2 py-3 text-[10px] font-medium tracking-wide whitespace-nowrap text-[#0F4C42] shadow-xs sm:px-2.5 sm:py-5 sm:text-[13px]"
                  >
                    Dental Treatments
                  </span>
                </motion.div>
              </div>

              {/* Portrait Card */}
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative col-span-8 h-[140px] overflow-hidden rounded-xl bg-slate-100 shadow-sm sm:h-[320px]"
              >
                <img
                  src={PHOTOS.smilingPatientSenior}
                  alt="Smiling dental patient in clinic chair"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </motion.div>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-3 sm:gap-6 lg:col-span-6">
            {/* Top-Right Sub-Row: Young Patient Portrait + Vertical Dentures Pill */}
            <div className="flex items-start gap-3 sm:gap-4">
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative h-[140px] flex-1 overflow-hidden rounded-xl bg-slate-100 shadow-sm sm:h-[325px]"
              >
                <img
                  src={PHOTOS.smilingPatientYoung}
                  alt="Happy patient with bright healthy smile"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </motion.div>

              {/* Right Gutter: Vertical Dentures Pill + Teeth Alignment Pill */}
              <div className="flex h-[140px] flex-col items-start justify-between py-1 sm:h-[325px] sm:py-2">
                <motion.div
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 3 }}
                  transition={{ duration: 0.45, delay: 0.15 }}
                >
                  <span
                    style={{ writingMode: "vertical-rl" }}
                    className="rotate-180 rounded-full bg-[#D8F3EC] px-2 py-3 text-[10px] font-medium tracking-wide whitespace-nowrap text-[#0F4C42] shadow-xs sm:px-2.5 sm:py-5 sm:text-[13px]"
                  >
                    Dentures
                  </span>
                </motion.div>

                <motion.span
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -2, scale: 1.04 }}
                  transition={{ duration: 0.45, delay: 0.2 }}
                  className="inline-flex items-center justify-center rounded-full bg-[#DCEEFF] px-3 py-1.5 text-[11px] font-medium whitespace-nowrap text-[#1E3A8A] shadow-xs sm:px-5 sm:py-2.5 sm:text-[13px]"
                >
                  Teeth Alignment
                </motion.span>
              </div>
            </div>

            {/* Bottom-Right Wide Treatment Suite Card */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative h-[115px] overflow-hidden rounded-xl bg-slate-100 shadow-sm sm:h-[240px]"
            >
              <img
                src={PHOTOS.clinicSuite}
                alt="Modern dental treatment suite"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
