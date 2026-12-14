import { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronDown,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { submitToGoogleSheets } from "../config/sheets";
import { useToast } from "../hooks/useToast";

const ENQUIRY_SUBJECTS = [
  "General Enquiry",
  "Treatment Cost & Packages",
  "Braces & Clear Aligners",
  "Dental Implants",
  "Emergency Dental Care",
];

const CLINICS = [
  "Babu Dental Clinic — Kandukur (Suresh Complex, Pamur Bus Stand Rd)",
];

const INITIAL_ENQUIRY = {
  name: "",
  phone: "",
  email: "",
  subject: ENQUIRY_SUBJECTS[0],
  clinic: CLINICS[0],
  message: "",
};

export default function ContactPage({ onBookClick }) {
  const [form, setForm] = useState(INITIAL_ENQUIRY);
  const [status, setStatus] = useState("idle"); // idle | submitting | success
  const { showToast } = useToast();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    await submitToGoogleSheets({ formType: "enquiry", ...form });
    setStatus("success");
    showToast(
      "Enquiry received! Dr. SK. Javeed's team will get back to you soon."
    );
  };

  const resetForm = () => {
    setForm(INITIAL_ENQUIRY);
    setStatus("idle");
  };

  return (
    <div className="w-full bg-white">
      {/* Hero Banner */}
      <section className="w-full pt-1">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#D8F3EC] via-[#FAF7F0] to-[#FFFFFF] px-5 py-6 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-display bg-gradient-to-r from-[#0D9488] via-[#0D9488] to-[#115E59] bg-clip-text text-[clamp(2.2rem,10vw,6.8rem)] leading-[0.92] font-extrabold tracking-[0.01em] text-transparent uppercase"
            >
              CONTACT US
            </motion.h1>

            <p className="mt-3 max-w-xl text-[13px] leading-[1.6] text-[#374151] sm:mt-5 sm:text-base sm:leading-[1.7]">
              Have a question about treatments, pricing, or dental emergencies?
              Send us a quick enquiry below or reach our{" "}
              <span className="font-bold text-[#111827]">
                BABU Dental Clinic
              </span>{" "}
              desk directly.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Cards + Enquiry Form */}
      <section className="w-full py-4 sm:py-12">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-4 sm:gap-8 lg:grid-cols-12">
            {/* Left Column: Direct Contact Cards */}
            <div className="flex flex-col gap-3 sm:gap-4 lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-xl bg-[#D8ECFF] p-4 sm:p-6"
              >
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#F8020C] sm:h-10 sm:w-10">
                    <Phone className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <h2 className="text-base font-semibold text-[#111827] sm:text-lg">
                    Call or WhatsApp
                  </h2>
                </div>
                <p className="mt-1.5 text-xs text-[#374151] sm:mt-2.5 sm:text-sm">
                  Speak directly with our front desk for fast assistance.
                </p>
                <a
                  href="tel:+919515548719"
                  className="mt-2 inline-block text-sm font-bold text-[#111827] hover:text-[#F8020C] sm:mt-3 sm:text-base"
                >
                  +91 95155 48719
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.08 }}
                className="rounded-xl bg-[#FAF7F0] p-4 sm:p-6"
              >
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#F8020C] sm:h-10 sm:w-10">
                    <Mail className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <h2 className="text-base font-semibold text-[#111827] sm:text-lg">
                    Email Support
                  </h2>
                </div>
                <p className="mt-1.5 text-xs text-[#374151] sm:mt-2.5 sm:text-sm">
                  Share X-rays, reports, or general treatment queries.
                </p>
                <a
                  href="mailto:babudentalclinicbydrjaveed@gmail.com"
                  className="mt-2 inline-block break-all text-sm font-bold text-[#111827] hover:text-[#F8020C] sm:mt-3 sm:text-base"
                >
                  babudentalclinicbydrjaveed@gmail.com
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.16 }}
                className="rounded-xl bg-[#D8F3EC] p-4 sm:p-6"
              >
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#F8020C] sm:h-10 sm:w-10">
                    <MapPin className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <h2 className="text-base font-semibold text-[#111827] sm:text-lg">
                    Visit Main Clinic
                  </h2>
                </div>
                <p className="mt-1.5 text-xs text-[#374151] sm:mt-2.5 sm:text-sm">
                  1st Floor, Suresh Complex, Pamur, Bus Stand Rd, beside Reliance
                  Smart Bazar, Kandukur, Andhra Pradesh 523105
                </p>
                <p className="mt-2 flex items-center gap-2 text-[11px] font-semibold text-[#111827] sm:text-xs">
                  <Clock className="h-3.5 w-3.5 text-[#F8020C]" />
                  <span>
                    Mon–Sat: 9:00 AM – 9:00 PM · Sun: 9:00 AM – 2:00 PM
                  </span>
                </p>
                <button
                  type="button"
                  onClick={() => onBookClick?.()}
                  className="group mt-3.5 inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#F8020C] px-5 py-2.5 text-[11px] font-semibold tracking-wider text-white transition hover:bg-[#D9020B] sm:mt-5 sm:px-6 sm:py-3 sm:text-xs"
                >
                  <span>BOOK APPOINTMENT</span>
                </button>
              </motion.div>
            </div>

            {/* Right Column: Quick Enquiry Form */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="rounded-xl bg-gradient-to-br from-[#FAF7F0] via-[#EBF7F4] to-[#FFFFFF] p-4 shadow-[0_12px_40px_-12px_rgba(15,23,42,0.06)] sm:p-10 lg:col-span-7"
            >
              <h2 className="text-2xl font-normal tracking-tight text-[#9CA3AF] sm:text-4xl">
                Send an{" "}
                <span className="font-medium text-[#111827]">Enquiry</span>
              </h2>
              <p className="mt-1.5 text-xs text-[#4B5563] sm:mt-2 sm:text-sm">
                Fill out this quick form and our team will get back to you
                shortly.
              </p>

              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-8 rounded-xl bg-white p-8 shadow-sm"
                >
                  <div className="flex items-center gap-3 text-emerald-600">
                    <CheckCircle2 className="h-7 w-7" />
                    <h3 className="text-xl font-bold text-slate-900">
                      Enquiry Received!
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    Thank you,{" "}
                    <span className="font-semibold text-slate-900">
                      {form.name}
                    </span>
                    . Your enquiry has been recorded and our BABU Dental team
                    will reply shortly.
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-6 cursor-pointer rounded-full bg-[#F8020C] px-7 py-3 text-xs font-semibold tracking-wider text-white transition hover:bg-[#D9020B]"
                  >
                    SEND ANOTHER ENQUIRY
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-4 space-y-2.5 sm:mt-7 sm:space-y-4">
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="YOUR NAME *"
                      className="w-full rounded-full bg-white px-4 py-3 text-[11px] font-medium tracking-wide text-slate-800 placeholder:text-[#9CA3AF] shadow-[0_2px_10px_rgba(0,0,0,0.02)] outline-none transition focus:ring-2 focus:ring-[#56ACF7]/40 sm:px-6 sm:py-4 sm:text-[13px]"
                    />
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="PHONE / WHATSAPP *"
                      className="w-full rounded-full bg-white px-4 py-3 text-[11px] font-medium tracking-wide text-slate-800 placeholder:text-[#9CA3AF] shadow-[0_2px_10px_rgba(0,0,0,0.02)] outline-none transition focus:ring-2 focus:ring-[#56ACF7]/40 sm:px-6 sm:py-4 sm:text-[13px]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="EMAIL ID"
                      className="w-full rounded-full bg-white px-4 py-3 text-[11px] font-medium tracking-wide text-slate-800 placeholder:text-[#9CA3AF] shadow-[0_2px_10px_rgba(0,0,0,0.02)] outline-none transition focus:ring-2 focus:ring-[#56ACF7]/40 sm:px-6 sm:py-4 sm:text-[13px]"
                    />
                    <div className="relative">
                      <select
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        className="w-full cursor-pointer appearance-none rounded-full bg-white px-4 py-3 pr-9 text-[11px] font-medium tracking-wide text-slate-800 shadow-[0_2px_10px_rgba(0,0,0,0.02)] outline-none transition focus:ring-2 focus:ring-[#56ACF7]/40 sm:px-6 sm:py-4 sm:pr-12 sm:text-[13px]"
                      >
                        {ENQUIRY_SUBJECTS.map((sub) => (
                          <option key={sub} value={sub}>
                            {sub}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute top-1/2 right-4 h-3.5 w-3.5 -translate-y-1/2 text-[#9CA3AF] sm:right-5 sm:h-4 sm:w-4" />
                    </div>
                  </div>

                  <div className="relative">
                    <select
                      name="clinic"
                      value={form.clinic}
                      onChange={handleChange}
                      className="w-full cursor-pointer appearance-none rounded-full bg-white px-4 py-3 pr-10 text-[11px] font-medium tracking-wide text-slate-800 shadow-[0_2px_10px_rgba(0,0,0,0.02)] outline-none transition focus:ring-2 focus:ring-[#56ACF7]/40 sm:px-6 sm:py-4 sm:pr-12 sm:text-[13px]"
                    >
                      {CLINICS.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-4 h-3.5 w-3.5 -translate-y-1/2 text-[#9CA3AF] sm:right-5 sm:h-4 sm:w-4" />
                  </div>

                  <textarea
                    name="message"
                    required
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="HOW CAN WE HELP YOU? *"
                    className="w-full rounded-xl bg-white px-4 py-3 text-[11px] font-medium tracking-wide text-slate-800 placeholder:text-[#9CA3AF] shadow-[0_2px_10px_rgba(0,0,0,0.02)] outline-none transition focus:ring-2 focus:ring-[#56ACF7]/40 sm:px-6 sm:py-4 sm:text-[13px]"
                  />

                  <div className="pt-1 sm:pt-2">
                    <motion.button
                      type="submit"
                      disabled={status === "submitting"}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="group inline-flex cursor-pointer items-center gap-4 rounded-full bg-[#F8020C] px-6 py-3 text-xs font-semibold tracking-[0.05em] text-white shadow-[0_14px_28px_-6px_rgba(223,77,27,0.45)] transition-colors hover:bg-[#D9020B] disabled:opacity-70 sm:px-8 sm:py-4 sm:text-[13px]"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>SENDING...</span>
                        </>
                      ) : (
                        <>
                          <span>SEND ENQUIRY</span>
                        </>
                      )}
                    </motion.button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
