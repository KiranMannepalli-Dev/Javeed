import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Clock, CheckCircle2, Loader2 } from "lucide-react";
import { submitToGoogleSheets } from "../config/sheets";
import { useToast } from "../hooks/useToast";

const TREATMENTS = [
  "General Dental Checkup",
  "Braces & Clear Aligners",
  "Dental Implants",
  "Teeth Whitening",
  "Root Canal Treatment",
  "Dentures & Crowns",
  "Porcelain Veneers & Smile Makeover",
  "Wisdom Tooth Extraction",
  "Pediatric (Kids) Dentistry",
  "Gum Treatment (Periodontics)",
  "Dental Bridges & Fillings",
];

export default function BookingModal({
  isOpen,
  onClose,
  defaultTreatment = TREATMENTS[0],
}) {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    treatment: defaultTreatment,
    date: "",
    time: "10:30 AM",
    notes: "",
  });
  const [status, setStatus] = useState("idle"); // idle | submitting | success
  const { showToast } = useToast();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    await submitToGoogleSheets({ formType: "booking", ...form });
    setStatus("success");
    showToast(
      `Appointment request sent for ${form.treatment}! Our Kandukur desk will confirm shortly.`
    );
  };

  const handleResetAndClose = () => {
    setStatus("idle");
    setForm({
      fullName: "",
      phone: "",
      email: "",
      treatment: TREATMENTS[0],
      date: "",
      time: "10:30 AM",
      notes: "",
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
          onClick={handleResetAndClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-xl bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={handleResetAndClose}
              aria-label="Close booking modal"
              className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200"
            >
              <X className="h-4 w-4" />
            </button>

            {status === "success" ? (
              <div className="flex flex-col items-center py-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <h3 className="mt-4 text-2xl font-bold text-slate-900">
                  Appointment Requested!
                </h3>
                <p className="mt-2 max-w-sm text-sm text-slate-600">
                  Thank you,{" "}
                  <span className="font-semibold text-slate-800">
                    {form.fullName}
                  </span>
                  . Our BABU Dental Clinic team will confirm your{" "}
                  <span className="font-semibold">{form.treatment}</span> slot
                  shortly.
                </p>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="mt-6 cursor-pointer rounded-full bg-[#F8020C] px-7 py-3 text-xs font-semibold tracking-wider text-white hover:bg-[#D9020B]"
                >
                  DONE
                </button>
              </div>
            ) : (
              <>
                <div className="pr-8">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#D8ECFF] px-3 py-1 text-xs font-semibold text-[#2563EB]">
                    <img
                      src="/BABU%20Dental%20Clinic%20favicon.png"
                      alt=""
                      aria-hidden="true"
                      className="h-4 w-4 object-contain"
                    />
                    <span>BABU DENTAL CLINIC</span>
                  </span>
                  <h3 className="mt-3 text-2xl font-bold text-slate-900">
                    Book Your Appointment
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Mon–Sat: 9:00 AM – 9:00 PM · Sun: 9:00 AM – 2:00 PM
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="e.g. Priya Sharma"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#56ACF7] focus:ring-2 focus:ring-[#56ACF7]/20"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 95155 48719"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#56ACF7] focus:ring-2 focus:ring-[#56ACF7]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#56ACF7] focus:ring-2 focus:ring-[#56ACF7]/20"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700">
                        Treatment
                      </label>
                      <select
                        name="treatment"
                        value={form.treatment}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#56ACF7] focus:ring-2 focus:ring-[#56ACF7]/20"
                      >
                        {TREATMENTS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                        <Calendar className="h-3.5 w-3.5 text-[#F8020C]" />
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        name="date"
                        required
                        value={form.date}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#56ACF7] focus:ring-2 focus:ring-[#56ACF7]/20"
                      />
                    </div>
                    <div>
                      <label className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                        <Clock className="h-3.5 w-3.5 text-[#F8020C]" />
                        Preferred Time
                      </label>
                      <select
                        name="time"
                        value={form.time}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#56ACF7] focus:ring-2 focus:ring-[#56ACF7]/20"
                      >
                        <option>09:30 AM</option>
                        <option>11:00 AM</option>
                        <option>01:00 PM</option>
                        <option>04:00 PM</option>
                        <option>06:30 PM</option>
                        <option>08:00 PM</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Notes (Optional)
                    </label>
                    <textarea
                      name="notes"
                      rows={2}
                      value={form.notes}
                      onChange={handleChange}
                      placeholder="Any symptoms or questions..."
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none transition focus:border-[#56ACF7] focus:ring-2 focus:ring-[#56ACF7]/20"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F8020C] py-3.5 text-xs font-semibold tracking-wider text-white shadow-lg shadow-[#F8020C]/30 transition hover:bg-[#D9020B] disabled:opacity-70"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>SUBMITTING...</span>
                      </>
                    ) : (
                      <span>CONFIRM APPOINTMENT</span>
                    )}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
