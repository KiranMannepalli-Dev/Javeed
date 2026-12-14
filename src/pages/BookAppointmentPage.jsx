import { motion } from "framer-motion";
import { CalendarCheck, ShieldCheck, Sparkles } from "lucide-react";
import AppointmentSection from "../components/AppointmentSection";

const VISIT_ASSURANCES = [
  {
    icon: CalendarCheck,
    title: "Zero-Hassle Scheduling",
    desc: "Pick your preferred branch, treatment, date, and time slot in under 30 seconds.",
    bg: "bg-[#D8ECFF]",
  },
  {
    icon: Sparkles,
    title: "3D Digital Assessment",
    desc: "Every new consultation includes a gentle visual checkup and clear treatment walkthrough.",
    bg: "bg-[#FAF7F0]",
  },
  {
    icon: ShieldCheck,
    title: "No Prepayment Required",
    desc: "Reserve your slot free online and pay only after your in-clinic consultation.",
    bg: "bg-[#D8F3EC]",
  },
];

export default function BookAppointmentPage() {
  return (
    <div className="w-full bg-white">
      {/* Hero Banner */}
      <section className="w-full pt-1">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#FAF7F0] via-[#EDF6FF] to-[#FFFFFF] px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-display bg-gradient-to-r from-[#2563EB] via-[#2563EB] to-[#1D4ED8] bg-clip-text text-[clamp(2.8rem,7.8vw,6.8rem)] leading-[0.92] font-extrabold tracking-[0.01em] text-transparent uppercase"
            >
              BOOK APPOINTMENT
            </motion.h1>

            <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <p className="max-w-xl text-[15px] leading-[1.7] text-[#374151] sm:text-base">
                Schedule your visit at{" "}
                <span className="font-bold text-[#111827]">
                  BABU Dental Clinic
                </span>{" "}
                in seconds. Choose your preferred treatment, clinic branch, and
                convenient time slot below.
              </p>

              <div className="flex flex-wrap gap-2.5">
                {[
                  "Instant Request",
                  "Mon–Sat: 9 AM – 9 PM",
                  "Sun: 9 AM – 2 PM",
                ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white/85 px-4 py-2 text-xs font-semibold text-slate-700 shadow-xs"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reassurance Cards */}
      <section className="w-full pt-8 sm:pt-10">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {VISIT_ASSURANCES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className={`rounded-xl ${item.bg} p-6`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#F8020C]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="text-lg font-semibold text-[#111827]">
                      {item.title}
                    </h2>
                  </div>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-[#374151]">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Appointment Form Section */}
      <div className="pt-8 sm:pt-10">
        <AppointmentSection />
      </div>
    </div>
  );
}
