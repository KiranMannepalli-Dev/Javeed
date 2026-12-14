import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShieldCheck, FileText } from "lucide-react";

const LEGAL_CONTENT = {
  privacy: {
    title: "Privacy & Policy",
    subtitle: "Effective Date: December 2026 • BABU Dental Clinic",
    icon: ShieldCheck,
    sections: [
      {
        heading: "1. Information We Collect",
        body: "When you book an appointment or submit an enquiry on our website, we collect your name, phone number, email address, preferred date/time, and any treatment notes you voluntarily provide.",
      },
      {
        heading: "2. How We Use Your Information",
        body: "Your contact and appointment details are used solely to schedule consultations, confirm dental visits, respond to enquiries, and provide patient support at BABU Dental Clinic, Kandukur.",
      },
      {
        heading: "3. Data Protection & Confidentiality",
        body: "We treat all patient and enquiry information as strictly confidential. We do not sell, rent, or trade your personal details with third parties for marketing purposes.",
      },
      {
        heading: "4. Cookies & Essential Storage",
        body: "We use essential browser storage to remember your cookie preferences and improve website usability. You can manage or clear your browser storage at any time.",
      },
      {
        heading: "5. Contact Us",
        body: "For any privacy questions or to update/remove your submitted enquiry details, please contact us at babudentalclinicbydrjaveed@gmail.com or call +91 95155 48719.",
      },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    subtitle: "Effective Date: December 2026 • BABU Dental Clinic",
    icon: FileText,
    sections: [
      {
        heading: "1. Medical & Dental Disclaimer",
        body: "Information provided on this website—including treatment descriptions, smile galleries, and educational guides—is for general informational purposes only and does not replace an in-person clinical examination by a qualified dentist.",
      },
      {
        heading: "2. Appointments & Scheduling",
        body: "Online appointment requests are subject to confirmation by our clinic desk. If you need to reschedule or cancel a confirmed visit, please inform us in advance by calling +91 95155 48719.",
      },
      {
        heading: "3. Treatment Plans & Pricing",
        body: "Final treatment recommendations, timelines, and costs are determined only after clinical diagnosis, digital X-rays/3D scans, and consultation with Dr. Sk.Javeed and our specialist team.",
      },
      {
        heading: "4. Website Usage",
        body: "All branding, clinic photography, and content on this website belong to BABU Dental Clinic and may not be copied, redistributed, or used commercially without prior written permission.",
      },
      {
        heading: "5. Updates to These Terms",
        body: "BABU Dental Clinic may update these Terms & Conditions periodically to reflect clinic policies or regulatory standards. Continued use of the website constitutes acceptance of the current terms.",
      },
    ],
  },
};

export default function LegalModal({ type, onClose }) {
  const content = type ? LEGAL_CONTENT[type] : null;

  useEffect(() => {
    if (!type) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [type, onClose]);

  return (
    <AnimatePresence>
      {content && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 bg-gradient-to-r from-[#D8ECFF]/60 via-[#EDF6FF]/60 to-white px-6 py-5 sm:px-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB]">
                  <content.icon className="h-5 w-5" />
                </div>
                <div>
                  <h2
                    id="legal-modal-title"
                    className="text-lg font-bold tracking-tight text-[#111827] sm:text-xl"
                  >
                    {content.title}
                  </h2>
                  <p className="text-xs font-medium text-[#4B5563]">
                    {content.subtitle}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={`Close ${content.title}`}
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-4 overflow-y-auto px-6 py-5 sm:px-8 sm:py-6">
              {content.sections.map((section) => (
                <div key={section.heading}>
                  <h3 className="text-sm font-semibold text-[#111827]">
                    {section.heading}
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#374151] sm:text-sm">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="flex justify-end border-t border-slate-100 bg-slate-50/70 px-6 py-3.5 sm:px-8">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-full bg-[#111827] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#DF4D1B]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
