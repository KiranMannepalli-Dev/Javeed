import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
} from "lucide-react";
import ConsultationBanner from "../components/ConsultationBanner";

const KANDUKUR_CLINIC = {
  name: "Babu Dental Clinic — Kandukur",
  badge: "Main Clinic",
  plusCode: "6W62+QQ Kandukur, Andhra Pradesh",
  address:
    "1st Floor, Suresh Complex, Pamur, Bus Stand Rd, beside Reliance Smart Bazar, Kandukur, Andhra Pradesh 523105",
  phone: "+91 95155 48719",
  hours: "Mon–Sat: 9:00 AM – 9:00 PM | Sun: 9:00 AM – 2:00 PM",
  image: "/images/about-consultation-suite.webp",
  features: [
    "3D CBCT & Digital Implantology",
    "Dedicated Sterilization Bay",
    "Beside Reliance Smart Bazar, Pamur Bus Stand Rd",
  ],
  mapQuery:
    "https://maps.google.com/?q=6W62%2BQQ+Kandukur,+Andhra+Pradesh",
  mapEmbed:
    "https://maps.google.com/maps?q=6W62%2BQQ+Kandukur,+Andhra+Pradesh&t=&z=16&ie=UTF8&iwloc=&output=embed",
};

export default function ClinicsPage({ onBookClick }) {
  return (
    <div className="w-full bg-white">
      {/* Hero Banner */}
      <section className="w-full pt-1">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#D8ECFF] via-[#EDF6FF] to-[#FFFFFF] px-5 py-6 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-display bg-gradient-to-r from-[#2563EB] via-[#2563EB] to-[#1D4ED8] bg-clip-text text-[clamp(2.2rem,10vw,6.8rem)] leading-[0.92] font-extrabold tracking-[0.01em] text-transparent uppercase"
            >
              OUR CLINIC
            </motion.h1>

            <div className="mt-3 flex flex-col justify-between gap-4 sm:mt-5 sm:gap-6 lg:flex-row lg:items-end">
              <p className="max-w-xl text-[13px] leading-[1.6] text-[#374151] sm:text-base sm:leading-[1.7]">
                Visit{" "}
                <span className="font-bold text-[#111827]">
                  BABU Dental Clinic in Kandukur
                </span>{" "}
                — equipped with modern 3D diagnostics, calm treatment suites,
                and caring specialists open 7 days a week.
              </p>

              <div className="flex flex-wrap gap-1.5 sm:gap-2.5">
                {[
                  "Open 7 Days",
                  "Mon–Sat: 9 AM – 9 PM",
                  "Sun: 9 AM – 2 PM",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/85 px-3 py-1.5 text-[11px] font-semibold text-slate-700 shadow-xs sm:px-4 sm:py-2 sm:text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kandukur Clinic Details + Interactive Google Map */}
      <section className="w-full py-4 sm:py-10">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12">
            {/* Left: Compact Clinic Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="overflow-hidden rounded-xl border border-slate-100 bg-[#FAF7F0] shadow-sm lg:col-span-6"
            >
              <div className="relative h-[150px] w-full overflow-hidden sm:h-[195px]">
                <img
                  src={KANDUKUR_CLINIC.image}
                  alt={KANDUKUR_CLINIC.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-transparent to-transparent" />
                <div className="absolute right-5 bottom-4 left-5">
                  <span className="inline-block rounded-full bg-[#F8020C] px-3 py-0.5 text-[11px] font-semibold text-white">
                    {KANDUKUR_CLINIC.badge}
                  </span>
                  <h2 className="mt-1.5 flex items-center gap-2.5 text-xl font-semibold text-white sm:text-2xl">
                    <img
                      src="/BABU%20Dental%20Clinic%20favicon.png"
                      alt=""
                      aria-hidden="true"
                      className="h-7 w-7 shrink-0 rounded-full bg-white p-0.5 object-contain"
                    />
                    <span>{KANDUKUR_CLINIC.name}</span>
                  </h2>
                </div>
              </div>

              <div className="p-4 sm:p-6">
                <div className="grid grid-cols-1 gap-3 text-xs text-[#374151] sm:grid-cols-2 sm:gap-3.5 sm:text-[13px]">
                  <div className="flex items-start gap-2.5 sm:col-span-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F8020C]" />
                    <div>
                      <p className="font-semibold text-[#111827]">Address</p>
                      <p>{KANDUKUR_CLINIC.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F8020C]" />
                    <div>
                      <p className="font-semibold text-[#111827]">Phone</p>
                      <a
                        href="tel:+919515548719"
                        className="hover:text-[#F8020C]"
                      >
                        {KANDUKUR_CLINIC.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F8020C]" />
                    <div>
                      <p className="font-semibold text-[#111827]">Hours</p>
                      <p>{KANDUKUR_CLINIC.hours}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:mt-5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => onBookClick?.()}
                    className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#F8020C] px-5 py-2.5 text-[11px] font-semibold tracking-wider text-white shadow-md shadow-[#F8020C]/25 transition hover:bg-[#D9020B] sm:px-6 sm:py-3 sm:text-xs"
                  >
                    <span>BOOK APPOINTMENT</span>
                  </button>

                  <a
                    href={KANDUKUR_CLINIC.mapQuery}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-[11px] font-semibold tracking-wider text-slate-700 transition hover:border-[#2563EB] hover:text-[#2563EB] sm:px-5 sm:py-3 sm:text-xs"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    <span>GET DIRECTIONS</span>
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Right: Compact Live Embedded Google Map */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="flex flex-col overflow-hidden rounded-xl border border-slate-100 bg-[#D8ECFF] p-3 shadow-sm lg:col-span-6"
            >
              <iframe
                title="Babu Dental Clinic Kandukur Location Map"
                src={KANDUKUR_CLINIC.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[220px] w-full flex-1 rounded-xl border-0 bg-white lg:h-full"
              />
              <div className="flex items-center justify-between px-2 pt-2.5 pb-1 text-xs font-medium text-[#1E3A8A]">
                <span>{KANDUKUR_CLINIC.plusCode}</span>
                <a
                  href={KANDUKUR_CLINIC.mapQuery}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold underline hover:text-[#F8020C]"
                >
                  Open in Google Maps
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <ConsultationBanner onBookClick={() => onBookClick?.()} />
    </div>
  );
}
