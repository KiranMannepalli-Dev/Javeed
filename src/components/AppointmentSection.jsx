import { useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  ChevronDown,
  Clock,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { submitToGoogleSheets } from "../config/sheets";
import { useToast } from "../hooks/useToast";

const MARQUEE_SERVICES = [
  "Braces",
  "Invisalign",
  "Teeth Cleaning",
  "Dentures",
  "Dental Implants",
  "Root Canal",
];

const SERVICES = [
  "Braces",
  "Invisalign",
  "Teeth Cleaning",
  "Dentures",
  "Dental Implants",
  "Teeth Whitening",
  "Root Canal Treatment",
  "Porcelain Veneers & Smile Makeover",
  "Wisdom Tooth Extraction",
  "Pediatric (Kids) Dentistry",
  "Gum Treatment (Periodontics)",
  "Dental Bridges & Fillings",
  "General Dental Checkup",
];

const CLINICS = [
  "Babu Dental Clinic — Suresh Complex, Pamur Bus Stand Rd, Kandukur",
];

const TIME_SLOTS = [
  "09:00 AM",
  "10:30 AM",
  "12:00 PM",
  "02:00 PM",
  "04:30 PM",
  "06:30 PM",
  "08:00 PM",
];

const INITIAL_FORM = {
  name: "",
  contactNo: "",
  email: "",
  age: "",
  service: "",
  clinic: "",
  date: "",
  time: "",
};

export default function AppointmentSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle"); // idle | submitting | success
  const { showToast } = useToast();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    await submitToGoogleSheets({ formType: "appointment", ...form });
    setStatus("success");
    showToast(
      "Appointment booked! Our Kandukur clinic will confirm your slot shortly."
    );
  };

  const resetForm = () => {
    setForm(INITIAL_FORM);
    setStatus("idle");
  };

  return (
    <section id="booking" className="w-full bg-white pb-4 sm:pb-8">
      {/* Top Ivory Cream Services Marquee */}
      <div className="w-full overflow-hidden bg-[#FAF7F0] py-4 sm:py-5">
        <div className="animate-marquee flex items-center">
          {[
            ...MARQUEE_SERVICES,
            ...MARQUEE_SERVICES,
            ...MARQUEE_SERVICES,
            ...MARQUEE_SERVICES,
          ].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex shrink-0 items-center">
              <span className="font-playful px-5 text-2xl font-semibold tracking-tight text-[#111827] sm:px-8 sm:text-4xl lg:px-10 lg:text-[52px]">
                {item}
              </span>
              <span className="font-playful text-xl font-semibold text-[#2563EB] sm:text-3xl lg:text-4xl">
                +
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Rounded Appointment Card */}
      <div className="mx-auto mt-4 max-w-[1380px] px-5 sm:mt-8 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#FAF7F0] via-[#EBF7F4] to-[#FFFFFF] px-4 py-6 shadow-[0_12px_40px_-12px_rgba(15,23,42,0.06)] sm:px-12 sm:py-14 lg:px-16 lg:py-16"
        >
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Booking Form */}
            <div className="relative z-10 lg:col-span-7">
              <h2 className="text-2xl font-normal tracking-tight text-[#9CA3AF] sm:text-4xl lg:text-[46px]">
                Book{" "}
                <span className="font-medium text-[#111827]">Appointment</span>
              </h2>

              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-8 rounded-xl bg-white p-8 shadow-sm"
                >
                  <div className="flex items-center gap-3 text-emerald-600">
                    <CheckCircle2 className="h-7 w-7" />
                    <h3 className="text-xl font-bold text-slate-900">
                      Appointment Recorded!
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    Thank you,{" "}
                    <span className="font-semibold text-slate-900">
                      {form.name}
                    </span>
                    . Your appointment request has been saved and our BABU Dental
                    desk will confirm your slot shortly.
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-6 cursor-pointer rounded-full bg-[#DF4D1B] px-7 py-3 text-xs font-semibold tracking-wider text-white transition hover:bg-[#C94112]"
                  >
                    BOOK ANOTHER SLOT
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-2.5 sm:mt-8 sm:space-y-4">
                  {/* Row 1: Name & Contact */}
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="YOUR NAME"
                      className="w-full rounded-full bg-white px-4 py-3 text-[11px] font-medium tracking-wide text-slate-800 placeholder:text-[#9CA3AF] shadow-[0_2px_10px_rgba(0,0,0,0.02)] outline-none transition focus:ring-2 focus:ring-[#56ACF7]/40 sm:px-6 sm:py-4 sm:text-[13px]"
                    />
                    <input
                      type="tel"
                      name="contactNo"
                      required
                      value={form.contactNo}
                      onChange={handleChange}
                      placeholder="CONTACT NO."
                      className="w-full rounded-full bg-white px-4 py-3 text-[11px] font-medium tracking-wide text-slate-800 placeholder:text-[#9CA3AF] shadow-[0_2px_10px_rgba(0,0,0,0.02)] outline-none transition focus:ring-2 focus:ring-[#56ACF7]/40 sm:px-6 sm:py-4 sm:text-[13px]"
                    />
                  </div>

                  {/* Row 2: Email & Age */}
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="EMAIL ID"
                      className="w-full rounded-full bg-white px-4 py-3 text-[11px] font-medium tracking-wide text-slate-800 placeholder:text-[#9CA3AF] shadow-[0_2px_10px_rgba(0,0,0,0.02)] outline-none transition focus:ring-2 focus:ring-[#56ACF7]/40 sm:px-6 sm:py-4 sm:text-[13px]"
                    />
                    <input
                      type="number"
                      name="age"
                      min="1"
                      max="120"
                      value={form.age}
                      onChange={handleChange}
                      placeholder="YOUR AGE"
                      className="w-full rounded-full bg-white px-4 py-3 text-[11px] font-medium tracking-wide text-slate-800 placeholder:text-[#9CA3AF] shadow-[0_2px_10px_rgba(0,0,0,0.02)] outline-none transition focus:ring-2 focus:ring-[#56ACF7]/40 sm:px-6 sm:py-4 sm:text-[13px]"
                    />
                  </div>

                  {/* Row 3: Select Services */}
                  <div className="relative">
                    <select
                      name="service"
                      required
                      value={form.service}
                      onChange={handleChange}
                      className={`w-full cursor-pointer appearance-none rounded-full bg-white px-4 py-3 pr-10 text-[11px] font-medium tracking-wide shadow-[0_2px_10px_rgba(0,0,0,0.02)] outline-none transition focus:ring-2 focus:ring-[#56ACF7]/40 sm:px-6 sm:py-4 sm:pr-12 sm:text-[13px] ${form.service ? "text-slate-800" : "text-[#9CA3AF]"
                        }`}
                    >
                      <option value="" disabled>
                        SELECT SERVICES
                      </option>
                      {SERVICES.map((s) => (
                        <option key={s} value={s} className="text-slate-800">
                          {s}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-5 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
                  </div>

                  {/* Row 4: Select Clinic */}
                  <div className="relative">
                    <select
                      name="clinic"
                      required
                      value={form.clinic}
                      onChange={handleChange}
                      className={`w-full cursor-pointer appearance-none rounded-full bg-white px-4 py-3 pr-10 text-[11px] font-medium tracking-wide shadow-[0_2px_10px_rgba(0,0,0,0.02)] outline-none transition focus:ring-2 focus:ring-[#56ACF7]/40 sm:px-6 sm:py-4 sm:pr-12 sm:text-[13px] ${form.clinic ? "text-slate-800" : "text-[#9CA3AF]"
                        }`}
                    >
                      <option value="" disabled>
                        SELECT CLINIC
                      </option>
                      {CLINICS.map((c) => (
                        <option key={c} value={c} className="text-slate-800">
                          {c}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-5 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
                  </div>

                  {/* Row 5: Date & Time */}
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                    <div className="relative flex items-center rounded-full bg-white px-3.5 py-2.5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] focus-within:ring-2 focus-within:ring-[#56ACF7]/40 sm:px-5 sm:py-3.5">
                      <Calendar className="mr-2 h-3.5 w-3.5 shrink-0 text-[#9CA3AF] sm:mr-3 sm:h-4 sm:w-4" />
                      <input
                        type="date"
                        name="date"
                        required
                        aria-label="Select Date"
                        value={form.date}
                        onChange={handleChange}
                        className={`w-full bg-transparent text-[11px] font-medium tracking-wide outline-none sm:text-[13px] ${form.date ? "text-slate-800" : "text-[#9CA3AF]"
                          }`}
                      />
                    </div>

                    <div className="relative flex items-center rounded-full bg-white px-3.5 py-2.5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] focus-within:ring-2 focus-within:ring-[#56ACF7]/40 sm:px-5 sm:py-3.5">
                      <Clock className="mr-2 h-3.5 w-3.5 shrink-0 text-[#9CA3AF] sm:mr-3 sm:h-4 sm:w-4" />
                      <select
                        name="time"
                        required
                        aria-label="Select Time"
                        value={form.time}
                        onChange={handleChange}
                        className={`w-full cursor-pointer appearance-none bg-transparent pr-5 text-[11px] font-medium tracking-wide outline-none sm:pr-6 sm:text-[13px] ${form.time ? "text-slate-800" : "text-[#9CA3AF]"
                          }`}
                      >
                        <option value="" disabled>
                          SELECT TIME
                        </option>
                        {TIME_SLOTS.map((slot) => (
                          <option
                            key={slot}
                            value={slot}
                            className="text-slate-800"
                          >
                            {slot}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-5 h-4 w-4 text-[#9CA3AF]" />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2 sm:pt-4">
                    <motion.button
                      type="submit"
                      disabled={status === "submitting"}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="group inline-flex cursor-pointer items-center gap-4 rounded-full bg-[#DF4D1B] px-6 py-3 text-xs font-semibold tracking-[0.05em] text-white shadow-[0_14px_28px_-6px_rgba(223,77,27,0.45)] transition-colors hover:bg-[#C94112] disabled:opacity-70 sm:px-8 sm:py-4 sm:text-[13px]"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>SUBMITTING...</span>
                        </>
                      ) : (
                        <>
                          <span>BOOK APPOINTMENT</span>
                        </>
                      )}
                    </motion.button>
                  </div>
                </form>
              )}
            </div>

            {/* Right Column: Dental Instruments Visual */}
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.75,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="hidden items-end justify-end lg:col-span-5 lg:flex lg:-mb-16"
            >
              <img
                src="https://images.unsplash.com/photo-1588776813677-77aaf5595b83?auto=format&fit=crop&w=800&q=85"
                alt="Dentist gloved hand holding stainless steel dental instruments"
                className="max-h-[500px] w-auto rounded-2xl object-contain mix-blend-multiply"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
