import { lazy, Suspense, useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import FooterSection from "./components/FooterSection";
import BookingModal from "./components/BookingModal";
import LegalModal from "./components/LegalModal";
import WhatsAppButton from "./components/WhatsAppButton";
import CookieConsent from "./components/CookieConsent";
import WelcomePopup from "./components/WelcomePopup";
import { ToastProvider } from "./components/ToastContext";
import HomePage from "./pages/HomePage";

const AboutPage = lazy(() => import("./pages/AboutPage"));
const TreatmentsPage = lazy(() => import("./pages/TreatmentsPage"));
const ClinicsPage = lazy(() => import("./pages/ClinicsPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const BookAppointmentPage = lazy(() => import("./pages/BookAppointmentPage"));

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname, hash]);

  return null;
}

function AnimatedRoutes({ openBooking }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <Suspense fallback={<div className="min-h-[60vh]" />}>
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
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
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
      <div className="min-h-screen bg-white text-slate-900">
        <ScrollToTop />
        <Navbar onBookClick={() => openBooking()} />
        <main>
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
        <WelcomePopup onBookClick={() => openBooking()} />
      </div>
    </ToastProvider>
  );
}
