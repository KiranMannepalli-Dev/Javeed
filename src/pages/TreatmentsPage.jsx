import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Clock, Sparkles } from "lucide-react";
import ConsultationBanner from "../components/ConsultationBanner";

const CATEGORIES = ["All", "Alignment", "Restorative", "Cosmetic", "Preventive"];

const TREATMENT_LIST = [
  {
    id: "braces",
    title: "Braces",
    bookingValue: "Braces & Clear Aligners",
    category: "Alignment",
    duration: "12–18 Months",
    comfort: "Gentle",
    bg: "bg-[#FAF7F0]",
    description:
      "Precision metal and ceramic braces engineered for predictable, comfortable tooth alignment for teens and adults.",
    highlights: ["3D digital bite mapping", "Low-profile brackets", "Monthly progress checks"],
  },
  {
    id: "invisalign",
    title: "Invisalign",
    bookingValue: "Braces & Clear Aligners",
    category: "Alignment",
    duration: "6–14 Months",
    comfort: "Removable",
    bg: "bg-[#D8ECFF]",
    description:
      "Virtually invisible, custom-molded clear aligners that straighten your smile without wires or dietary restrictions.",
    highlights: ["Clear & discreet trays", "Easy to brush & floss", "Preview your final smile"],
  },
  {
    id: "implants",
    title: "Dental Implants",
    bookingValue: "Dental Implants",
    category: "Restorative",
    duration: "1–2 Visits",
    comfort: "Permanent",
    bg: "bg-[#D8F3EC]",
    description:
      "Biocompatible titanium implants topped with natural ceramic crowns that look, feel, and function like real teeth.",
    highlights: ["Guided 3D placement", "Natural enamel match", "Lifetime structural strength"],
  },
  {
    id: "dentures",
    title: "Dentures & Crowns",
    bookingValue: "Dentures & Crowns",
    category: "Restorative",
    duration: "2–3 Visits",
    comfort: "Custom Fit",
    bg: "bg-[#FAF7F0]",
    description:
      "Lightweight, natural-looking partial or full dentures and zirconia crowns crafted for effortless chewing and speaking.",
    highlights: ["Zero-slip precision fit", "Stain-resistant finish", "Soft gum-friendly base"],
  },
  {
    id: "whitening",
    title: "Teeth Whitening",
    bookingValue: "Teeth Whitening",
    category: "Cosmetic",
    duration: "45 Mins",
    comfort: "Sensitivity-Free",
    bg: "bg-[#D8ECFF]",
    description:
      "In-clinic LED-activated whitening that safely lifts deep stains by up to 6 shades in a single relaxing session.",
    highlights: ["Enamel-safe gel", "Instant bright results", "Post-care shade guide"],
  },
  {
    id: "root-canal",
    title: "Root Canal Care",
    bookingValue: "Root Canal Treatment",
    category: "Preventive",
    duration: "45–60 Mins",
    comfort: "Painless",
    bg: "bg-[#D8F3EC]",
    description:
      "Single-sitting rotary endodontics under digital magnification to save infected teeth calmly and painlessly.",
    highlights: ["Single-visit option", "Apex locator precision", "Protective crown seal"],
  },
  {
    id: "veneers",
    title: "Porcelain Veneers",
    bookingValue: "Porcelain Veneers & Smile Makeover",
    category: "Cosmetic",
    duration: "2 Visits",
    comfort: "Ultra-Thin",
    bg: "bg-[#FAF7F0]",
    description:
      "Custom-crafted, ultra-thin porcelain shells that mask chips, gaps, and discoloration for a camera-ready smile.",
    highlights: ["Minimal enamel prep", "Natural translucency", "Stain-proof ceramic"],
  },
  {
    id: "wisdom-tooth",
    title: "Wisdom Tooth Care",
    bookingValue: "Wisdom Tooth Extraction",
    category: "Preventive",
    duration: "30–45 Mins",
    comfort: "Gentle",
    bg: "bg-[#D8ECFF]",
    description:
      "Minimally invasive wisdom tooth evaluation and painless surgical removal with guided digital X-ray planning.",
    highlights: ["Digital X-ray mapping", "Local comfort numbing", "Fast recovery guide"],
  },
  {
    id: "pediatric",
    title: "Pediatric Dentistry",
    bookingValue: "Pediatric (Kids) Dentistry",
    category: "Preventive",
    duration: "30 Mins",
    comfort: "Kid-Friendly",
    bg: "bg-[#D8F3EC]",
    description:
      "Gentle cavity prevention, fluoride protection, and fun, anxiety-free checkups tailored for growing smiles.",
    highlights: ["Calm child-friendly suite", "Sealants & fluoride", "Habit & growth guidance"],
  },
  {
    id: "gum-care",
    title: "Gum Treatment",
    bookingValue: "Gum Treatment (Periodontics)",
    category: "Preventive",
    duration: "45 Mins",
    comfort: "Laser-Assisted",
    bg: "bg-[#FAF7F0]",
    description:
      "Deep ultrasonic scaling and laser gum therapy to stop bleeding gums, tighten loose teeth, and restore fresh breath.",
    highlights: ["Ultrasonic gentle clean", "Laser pocket care", "Long-term gum health"],
  },
  {
    id: "bridges-fillings",
    title: "Bridges & Fillings",
    bookingValue: "Dental Bridges & Fillings",
    category: "Restorative",
    duration: "30–60 Mins",
    comfort: "Tooth-Colored",
    bg: "bg-[#D8ECFF]",
    description:
      "Invisible composite fillings and custom ceramic dental bridges that seamlessly restore strength and bite balance.",
    highlights: ["BPA-free resin match", "Zero metal lines", "Durable bite support"],
  },
  {
    id: "cleaning",
    title: "Cleaning & Checkup",
    bookingValue: "General Dental Checkup",
    category: "Preventive",
    duration: "30 Mins",
    comfort: "Refreshing",
    bg: "bg-[#D8F3EC]",
    description:
      "Comprehensive oral exam, ultrasonic plaque & tartar removal, and stain polishing to keep your smile healthy.",
    highlights: ["Digital cavity screening", "Gentle stain polish", "Preventive care plan"],
  },
];

const CARE_STEPS = [
  {
    step: "01",
    title: "3D Digital Scan",
    desc: "Quick, mess-free intraoral imaging to map your teeth and gums with pinpoint accuracy.",
  },
  {
    step: "02",
    title: "Personalized Plan",
    desc: "Your specialist walks you through clear options, timelines, and transparent pricing.",
  },
  {
    step: "03",
    title: "Gentle Treatment",
    desc: "Relax in our calm suites while our team delivers precision care with minimal downtime.",
  },
];

export default function TreatmentsPage({ onBookClick }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? TREATMENT_LIST
      : TREATMENT_LIST.filter((t) => t.category === activeCategory);

  return (
    <div className="w-full bg-white">
      {/* Hero Banner */}
      <section className="w-full pt-1">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#FAF7F0] via-[#FCFBF7] to-[#FFFFFF] px-5 py-6 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-display bg-gradient-to-r from-[#2563EB] via-[#2563EB] to-[#1E40AF] bg-clip-text text-[clamp(2.2rem,10vw,6.8rem)] leading-[0.92] font-extrabold tracking-[0.01em] text-transparent uppercase"
            >
              OUR TREATMENTS
            </motion.h1>

            <div className="mt-3 flex flex-col items-start justify-between gap-4 sm:mt-5 sm:gap-6 lg:flex-row lg:items-end">
              <p className="max-w-xl text-[13px] leading-[1.6] text-[#374151] sm:text-base sm:leading-[1.7]">
                From routine preventive cleanings to Invisalign, implants, and
                cosmetic smile makeovers — every treatment at{" "}
                <span className="font-bold text-[#111827]">
                  BABU Dental Clinic
                </span>{" "}
                is tailored for comfort and lasting results.
              </p>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-wide transition-colors sm:px-5 sm:py-2 sm:text-xs ${
                        isActive
                          ? "text-white"
                          : "bg-white/85 text-slate-700 hover:bg-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="treatment-filter-pill"
                          transition={{
                            type: "spring",
                            stiffness: 360,
                            damping: 28,
                          }}
                          className="absolute inset-0 rounded-full bg-[#F8020C]"
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filtered Treatments Grid */}
      <section className="w-full py-10 sm:py-12">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <motion.div
            layout
            className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((item) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ y: -6 }}
                  className={`flex flex-col justify-between rounded-xl ${item.bg} p-3.5 shadow-xs transition-shadow hover:shadow-lg sm:p-7`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-1 sm:gap-2">
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[9.5px] font-semibold text-[#111827] sm:px-3.5 sm:py-1 sm:text-[11px]">
                        {item.category}
                      </span>
                      <span className="hidden items-center gap-1 rounded-full bg-white/80 px-3 py-1 text-[11px] font-medium text-slate-700 sm:inline-flex">
                        <Clock className="h-3 w-3 text-[#F8020C]" />
                        {item.duration}
                      </span>
                      <span className="hidden items-center gap-1 rounded-full bg-white/80 px-3 py-1 text-[11px] font-medium text-slate-700 sm:inline-flex">
                        <Sparkles className="h-3 w-3 text-[#3B82F6]" />
                        {item.comfort}
                      </span>
                    </div>

                    <h2 className="mt-2.5 text-sm leading-snug font-semibold tracking-tight text-[#111827] sm:mt-5 sm:text-2xl">
                      {item.title}
                    </h2>
                    <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-[#374151] sm:mt-2.5 sm:line-clamp-none sm:text-[14px] sm:leading-relaxed">
                      {item.description}
                    </p>

                    <ul className="mt-5 hidden space-y-2 sm:block">
                      {item.highlights.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-center gap-2 text-[13px] font-medium text-[#1F2937]"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[#F8020C]">
                            <Check className="h-3 w-3" />
                          </span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onBookClick?.(item.bookingValue)}
                    className="group mt-3 inline-flex w-fit cursor-pointer items-center rounded-full bg-[#F8020C] px-3.5 py-2 text-[10px] font-semibold tracking-wider text-white shadow-md shadow-[#F8020C]/25 transition hover:bg-[#D9020B] sm:mt-7 sm:px-6 sm:py-3 sm:text-xs"
                  >
                    <span className="sm:hidden">BOOK NOW</span>
                    <span className="hidden sm:inline">BOOK THIS TREATMENT</span>
                  </button>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 3-Step Patient Care Journey */}
      <section className="w-full py-3.5 sm:py-10">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="rounded-xl bg-[#FAF7F0] px-4 py-4 sm:px-12 sm:py-12">
            <h2 className="text-xl font-normal tracking-tight text-[#9CA3AF] sm:text-4xl">
              How Your Visit{" "}
              <span className="font-medium text-[#111827]">Works</span>
            </h2>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:mt-8 sm:gap-6 md:grid-cols-3">
              {CARE_STEPS.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="rounded-xl bg-white p-3 shadow-xs sm:p-6"
                >
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="text-base font-bold text-[#F8020C] sm:text-2xl">
                      {item.step}
                    </span>
                    <h3 className="text-sm font-semibold text-[#111827] sm:text-lg">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[#4B5563] sm:mt-2.5 sm:text-[13px] sm:leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ConsultationBanner onBookClick={() => onBookClick?.()} />
    </div>
  );
}
