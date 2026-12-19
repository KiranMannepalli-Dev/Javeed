import { useRef, useState } from "react";
import { motion } from "framer-motion";

const TEAM_MEMBERS = [
  {
    id: "javeed",
    name: "Dr. Sk.Javeed",
    role: "MS Implantologist",
    image: "/Professional%20Dentist%20Portrait%20Cutout.png",
  },
  {
    id: "afreen",
    name: "Dr. Md.Afreen farhat",
    role: "BDS",
    image: "/Smiling%20Hijabi%20Dental%20Doctor%20Portrait.png",
  },
  {
    id: "venkatesh",
    name: "Dr. Nettem Venkatesh",
    role: "MDS · Orthodontist",
    image: "/Professional%20Orthodontist%20Portrait.png",
  },
  {
    id: "jockson",
    name: "Dr. Tamanampalli Jockson",
    role: "MDS · Periodontics & Implantology",
    image: "/Confident%20Dentist%20in%20Lab%20Coat.png",
  },
  {
    id: "samarasimha",
    name: "Dr. Pinnika Samarasimha Yadav",
    role: "Conservative Dentistry & Endodontics",
    image: "/Smiling%20Doctor%20Portrait%20Cutout.png",
  },
];

export default function TeamSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef(null);

  const selectMember = (idx) => {
    const clamped = Math.max(0, Math.min(TEAM_MEMBERS.length - 1, idx));
    setActiveIndex(clamped);

    if (trackRef.current) {
      const card = trackRef.current.children[clamped];
      if (card) {
        card.scrollIntoView({
          behavior: "smooth",
          inline: "nearest",
          block: "nearest",
        });
      }
    }
  };

  return (
    <section
      id="team"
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
              Our{" "}
              <span className="font-medium text-[#111827]">Expert Team</span>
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
            className="lg:col-span-5 lg:col-start-8"
          >
            <p className="text-[13px] leading-[1.6] text-[#374151] sm:text-[15px] sm:leading-[1.7]">
              The expert team at{" "}
              <strong className="font-bold text-[#111827]">Babu Dental</strong>{" "}
              is dedicated to providing personalized, comfortable care to help
              you achieve your best oral health.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Doctor Spotlight Cards Track */}
      <div className="mt-3 w-full sm:mt-8">
        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory items-end gap-5 overflow-x-auto px-5 pt-16 pb-2 [scrollbar-width:none] sm:gap-6 sm:px-8 sm:pt-20 sm:pb-4 lg:px-12 [&::-webkit-scrollbar]:hidden"
        >
          {TEAM_MEMBERS.map((member, idx) => {
            const isActive = idx === activeIndex;
            return (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => selectMember(idx)}
                className="group flex w-[180px] shrink-0 cursor-pointer snap-start flex-col items-center sm:w-[275px]"
              >
                {/* Card Frame */}
                <div
                  className={`relative flex h-[170px] w-full items-end justify-center overflow-visible rounded-xl transition-colors duration-500 sm:h-[260px] ${isActive
                    ? "bg-[#D8ECFF]"
                    : "bg-[#FAF7F0] group-hover:bg-[#D8F3EC]"
                    }`}
                >
                  <motion.div
                    animate={{
                      scale: 1,
                      y: 0,
                    }}
                    transition={{ type: "spring", stiffness: 260, damping: 24 }}
                    className="h-[205px] w-[168px] shrink-0 overflow-hidden rounded-b-xl sm:h-[310px] sm:w-[260px]"
                  >
                    <img
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      className={`h-full w-full object-contain object-bottom transition-all duration-500 ${isActive
                        ? "grayscale-0"
                        : "grayscale group-hover:grayscale-0"
                        }`}
                    />
                  </motion.div>
                </div>

                {/* Doctor Name & Role */}
                <div className="mt-3 text-center sm:mt-5">
                  <h3
                    className={`text-base font-semibold transition-colors duration-300 sm:text-[19px] ${isActive
                      ? "text-[#2563EB]"
                      : "text-[#111827] group-hover:text-[#2563EB]"
                      }`}
                  >
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-normal text-[#4B5563] sm:mt-1 sm:text-[13px]">
                    {member.role}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
