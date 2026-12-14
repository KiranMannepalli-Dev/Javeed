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
  col1Top: "/images/about-clinic-bright.webp",
  col1Bottom: "/images/about-patient-senior.webp",
  col2Tall: "/images/about-patient-young.webp",
  col3Center: "/images/about-consultation-suite.webp",
  col4Tall: "/images/about-clinic-suite.webp",
  col5Top: "/images/about-patient-young.webp",
  col5Bottom: "/images/about-clinic-bright.webp",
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

        {/* 5-Column Staggered Gallery Grid (Images Only) */}
        <div className="mt-5 grid grid-cols-2 items-end gap-2.5 sm:mt-8 sm:gap-4 lg:mt-10 lg:grid-cols-5 lg:gap-5">
            {/* Column 1: Tall Top + Short Bottom */}
            <div className="flex flex-col gap-2.5 sm:gap-4 lg:gap-5">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="group relative h-[150px] overflow-hidden rounded-xl bg-slate-100 shadow-sm sm:h-[240px] sm:rounded-2xl lg:h-[290px]"
              >
                <img
                  src={PHOTOS.col1Top}
                  alt="Babu Dental Clinic bright reception and interior"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative h-[90px] overflow-hidden rounded-xl bg-slate-100 shadow-sm sm:h-[135px] sm:rounded-2xl lg:h-[155px]"
              >
                <img
                  src={PHOTOS.col1Bottom}
                  alt="Smiling patient at Babu Dental Clinic"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </motion.div>
            </div>

            {/* Column 2: Single Tall Card */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative h-[250px] overflow-hidden rounded-xl bg-slate-100 shadow-sm sm:h-[391px] sm:rounded-2xl lg:h-[390px]"
            >
              <img
                src={PHOTOS.col2Tall}
                alt="Happy patient with a healthy smile"
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </motion.div>

            {/* Column 3: Centered Feature Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="group relative col-span-2 h-[170px] self-center overflow-hidden rounded-xl bg-slate-100 shadow-sm sm:h-[240px] sm:rounded-2xl lg:col-span-1 lg:h-[295px]"
            >
              <img
                src={PHOTOS.col3Center}
                alt="Babu Dental Clinic modern consultation suite"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </motion.div>

            {/* Column 4: Single Tall Card */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="group relative h-[250px] overflow-hidden rounded-xl bg-slate-100 shadow-sm sm:h-[391px] sm:rounded-2xl lg:h-[390px]"
            >
              <img
                src={PHOTOS.col4Tall}
                alt="Modern dental treatment suite"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </motion.div>

            {/* Column 5: Tall Top + Short Bottom */}
            <div className="flex flex-col gap-2.5 sm:gap-4 lg:gap-5">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="group relative h-[150px] overflow-hidden rounded-xl bg-slate-100 shadow-sm sm:h-[240px] sm:rounded-2xl lg:h-[290px]"
              >
                <img
                  src={PHOTOS.col5Top}
                  alt="Patient smile care at Babu Dental Clinic"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="group relative h-[90px] overflow-hidden rounded-xl bg-slate-100 shadow-sm sm:h-[135px] sm:rounded-2xl lg:h-[155px]"
              >
                <img
                  src={PHOTOS.col5Bottom}
                  alt="Babu Dental Clinic interior"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </motion.div>
            </div>
          </div>
      </div>
    </section>
  );
}
