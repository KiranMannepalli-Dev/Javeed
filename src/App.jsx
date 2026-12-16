import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import FooterSection from "./components/FooterSection";
import BookingModal from "./components/BookingModal";
import LegalModal from "./components/LegalModal";
import WhatsAppButton from "./components/WhatsAppButton";
import CookieConsent from "./components/CookieConsent";
import WelcomePopup from "./components/WelcomePopup";
import Preloader from "./components/Preloader";
import { ToastProvider } from "./components/ToastContext";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import TreatmentsPage from "./pages/TreatmentsPage";
import ClinicsPage from "./pages/ClinicsPage";
import ContactPage from "./pages/ContactPage";
import BookAppointmentPage from "./pages/BookAppointmentPage";
import NotFoundPage from "./pages/NotFoundPage";

const ROUTE_META = {
  "/": {
    title:
      "BABU Dental Clinic, Kandukur | Best Dentist & Dental Implants in Andhra Pradesh",
    description:
      "BABU Dental Clinic in Kandukur, Andhra Pradesh, led by Dr. Sk.Javeed (BDS, M.S Implantology Italy, FGCOI Europe, FAAD Germany). Painless dental implants, braces, clear aligners & root canal care.",
  },
  "/about": {
    title:
      "About Dr. Sk.Javeed & BABU Dental Clinic | Kandukur, Andhra Pradesh",
    description:
      "Meet Dr. Sk.Javeed (BDS, M.S Implantology Italy, FGCOI Europe, FAAD Germany) and explore BABU Dental Clinic's 7-step sterilization and digital 3D dentistry in Kandukur.",
  },
  "/treatments": {
    title:
      "Dental Treatments in Kandukur | Implants, Braces, Root Canal — BABU Dental",
    description:
      "Explore dental implants, braces, clear aligners, painless root canal treatment, teeth whitening, veneers, dentures & pediatric dentistry at BABU Dental Clinic, Kandukur.",
  },
  "/clinics": {
    title:
      "Our Clinic in Kandukur | Address, Map & Timings — BABU Dental Clinic",
    description:
      "Visit BABU Dental Clinic at 1st Floor, Suresh Complex, Pamur Bus Stand Rd, beside Reliance Smart Bazar, Kandukur, AP 523105. Open Mon–Sun. Call +91 95155 48719.",
  },
  "/contact": {
    title:
      "Contact BABU Dental Clinic, Kandukur | Phone, WhatsApp & Enquiry",
    description:
      "Contact BABU Dental Clinic in Kandukur, Andhra Pradesh. Call or WhatsApp +91 95155 48719 or send an online enquiry to Dr. Sk.Javeed's team.",
  },
  "/book-appointment": {
    title:
      "Book Dental Appointment in Kandukur | BABU Dental Clinic",
    description:
      "Book your dental consultation online at BABU Dental Clinic, Kandukur. Same-day & emergency slots available. Call +91 95155 48719.",
  },
};

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const meta = ROUTE_META[pathname] || {
      title: "404 — Page Not Found | BABU Dental Clinic, Kandukur",
      description:
        "The requested page could not be found. Visit BABU Dental Clinic in Kandukur, Andhra Pradesh or call +91 95155 48719.",
    };
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute("content", meta.description);
    }

    const pageUrl = `https://www.babudental.in${pathname === "/" ? "/" : pathname}`;
    const canonicalTag = document.querySelector('link[rel="canonical"]');
    if (canonicalTag) {
      canonicalTag.setAttribute("href", pageUrl);
    }
    const ogUrlTag = document.querySelector('meta[property="og:url"]');
    if (ogUrlTag) {
      ogUrlTag.setAttribute("content", pageUrl);
    }

    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function AnimatedRoutes({ openBooking }) {
  const location = useLocation();

  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
    >
      <Routes location={location}>
        <Route path="/" element={<HomePage onBookClick={openBooking} />} />
        <Route
          path="/about"
          element={<AboutPage onBookClick={openBooking} />}
        />
        <Route
          path="/treatments"
          element={<TreatmentsPage onBookClick={openBooking} />}
        />
        <Route
          path="/clinics"
          element={<ClinicsPage onBookClick={openBooking} />}
        />
        <Route
          path="/contact"
          element={<ContactPage onBookClick={openBooking} />}
        />
        <Route path="/book-appointment" element={<BookAppointmentPage />} />
        <Route path="*" element={<NotFoundPage onBookClick={openBooking} />} />
      </Routes>
    </motion.div>
  );
}

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [legalModal, setLegalModal] = useState(null);
  const [selectedTreatment, setSelectedTreatment] = useState(
    "General Dental Checkup"
  );

  const openBooking = (treatment = "General Dental Checkup") => {
    setSelectedTreatment(treatment);
    setBookingOpen(true);
  };

  return (
    <ToastProvider>
      <Preloader onComplete={() => setPreloaderDone(true)} />
      <div className="min-h-screen bg-white text-slate-900">
        <ScrollToTop />
        <Navbar onBookClick={() => openBooking()} />
        <main className="min-h-[80vh]">
          <AnimatedRoutes openBooking={openBooking} />
        </main>
        <FooterSection
          onSelectTreatment={openBooking}
          onOpenLegal={setLegalModal}
        />
        <BookingModal
          key={bookingOpen ? selectedTreatment : "closed"}
          isOpen={bookingOpen}
          onClose={() => setBookingOpen(false)}
          defaultTreatment={selectedTreatment}
        />
        <LegalModal
          type={legalModal}
          onClose={() => setLegalModal(null)}
        />
        <WhatsAppButton />
        <CookieConsent />
        <WelcomePopup
          canOpen={preloaderDone}
          onBookClick={() => openBooking()}
        />
      </div>
    </ToastProvider>
  );
}
