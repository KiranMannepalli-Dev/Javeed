import { motion } from "framer-motion";

const TREATMENTS = [
  {
    id: "braces",
    title: "Braces",
    bookingValue: "Braces & Clear Aligners",
    bg: "bg-[#FAF7F0]",
    tags: ["Dental Treatment", "Teeth Alignment", "Easy", "Dental Care"],
    image: encodeURI("/Braces.png"),
  },
  {
    id: "invisalign",
    title: "Invisalign",
    bookingValue: "Braces & Clear Aligners",
    bg: "bg-[#D8ECFF]",
    tags: ["Dental Treatment", "Teeth Alignment", "Moderate"],
    image: encodeURI("/Clear Aligner Smile Close-Up.png"),
  },
  {
    id: "dentures",
    title: "Dentures",
    bookingValue: "Dentures & Crowns",
    bg: "bg-[#D8F3EC]",
    tags: ["Dental Treatment", "Teeth Alignment", "Easy", "Dental Care"],
    image: encodeURI("/Glossy Complete Denture Set.png"),
  },
  {
    id: "implants",
    title: "Dental Implants",
    bookingValue: "Dental Implants",
    bg: "bg-[#EDF6FF]",
    tags: ["Dental Treatment", "Teeth Alignment", "Moderate"],
    image: encodeURI("/Dental Implant Crown Placement.png"),
  },
  {
    id: "whitening",
    title: "Teeth Whitening",
    bookingValue: "Teeth Whitening",
    bg: "bg-[#FAF7F0]",
    tags: ["Cosmetic Care", "Bright Smile", "Easy"],
    image: encodeURI("/Dental Whitening Shade Guide Palette.png"),
  },
  {
    id: "root-canal",
    title: "Root Canal Care",
    bookingValue: "Root Canal Treatment",
    bg: "bg-[#D8F3EC]",
    tags: ["Preventive", "Painless", "Single Visit"],
    image: encodeURI("/Root Canal Treatment Cross-Section.png"),
  },
  {
    id: "veneers",
    title: "Porcelain Veneers",
    bookingValue: "Porcelain Veneers & Smile Makeover",
    bg: "bg-[#D8ECFF]",
    tags: ["Cosmetic Care", "Smile Design", "2 Visits"],
    image: encodeURI("/Porcelain Veneer Placement Demonstration.png"),
  },
  {
    id: "wisdom-tooth",
    title: "Wisdom Tooth",
    bookingValue: "Wisdom Tooth Extraction",
    bg: "bg-[#FAF7F0]",
    tags: ["Oral Surgery", "Gentle Care", "3D X-Ray"],
    image: encodeURI("/Impacted Wisdom Tooth and Inflamed Gums.png"),
  },
  {
    id: "pediatric",
    title: "Pediatric Care",
    bookingValue: "Pediatric (Kids) Dentistry",
    bg: "bg-[#D8F3EC]",
    tags: ["Kids Dentistry", "Calm Suite", "Gentle"],
    image: encodeURI("/Happy Child\u2019s Dental Checkup.png"),
  },
  {
    id: "gum-care",
    title: "Gum Treatment",
    bookingValue: "Gum Treatment (Periodontics)",
    bg: "bg-[#EDF6FF]",
    tags: ["Periodontics", "Laser Care", "Healthy Gums"],
    image: encodeURI("/Periodontal Cleaning Close-Up.png"),
  },
  {
    id: "bridges",
    title: "Bridges & Fillings",
    bookingValue: "Dental Bridges & Fillings",
    bg: "bg-[#FAF7F0]",
    tags: ["Restorative", "Tooth-Colored", "Durable"],
    image: encodeURI("/Dental Filling and Bridge Restoration.png"),
  },
];

export default function TreatmentsSection({ onSelectTreatment }) {
  return (
    <section
      id="treatments"
      className="w-full overflow-hidden bg-white py-3.5 sm:py-8"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Top Header Row */}
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <h2 className="text-3xl leading-[1.12] font-normal tracking-tight text-[#9CA3AF] sm:text-5xl lg:text-[54px]">
              Available{" "}
              <span className="font-medium text-[#111827]">Treatments</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.6,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col justify-between gap-5 lg:col-span-5 lg:col-start-8"
          >
            <p className="text-[13px] leading-[1.6] text-[#374151] sm:text-[15px] sm:leading-[1.7]">
              At <strong className="font-bold text-[#111827]">Babu Dental</strong>, we offer a wide range of treatments, from routine
              cleanings and fillings to advanced procedures like implants and
              cosmetic dentistry. Our goal is to provide personalized care for
              all your dental needs.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Auto-Scrolling Horizontal Cards Track (pauses on hover) */}
      <div className="mt-4 w-full overflow-hidden pb-2 sm:mt-8 sm:pb-4">
        <div className="animate-treatments-scroll flex gap-4 pr-4 sm:gap-6 sm:pr-6">
          {[...TREATMENTS, ...TREATMENTS].map((item, idx) => (
            <motion.article
              key={`${item.id}-${idx}`}
              whileHover={{ y: -8 }}
              onClick={() => onSelectTreatment?.(item.bookingValue)}
              className={`group relative flex h-[300px] w-[215px] shrink-0 cursor-pointer flex-col justify-between overflow-hidden rounded-xl ${item.bg} p-4 shadow-xs transition-shadow duration-300 hover:shadow-xl sm:h-[430px] sm:w-[318px] sm:p-6`}
            >
              {/* Card Top: Title + Tags */}
              <div className="relative z-10">
                <h3 className="text-xl font-medium tracking-tight text-[#111827] sm:text-[26px]">
                  {item.title}
                </h3>

                <div className="mt-2 flex flex-wrap gap-1 sm:mt-3 sm:gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-medium text-[#374151] shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:px-3 sm:py-1 sm:text-[11px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Bottom: Max Size Perfect Fit PNG */}
              <div className="relative -mx-4 -mb-4 mt-1 flex flex-1 items-end justify-center overflow-hidden sm:-mx-6 sm:-mb-6">
                <img
                  src={item.image}
                  alt={item.title}
                  draggable={false}
                  className="h-full max-h-[175px] w-full origin-bottom scale-[1.12] object-contain object-bottom drop-shadow-[0_12px_20px_rgba(15,23,42,0.12)] transition-transform duration-500 ease-out group-hover:scale-[1.2] sm:max-h-[295px] sm:scale-[1.22] sm:group-hover:scale-[1.28]"
                />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
