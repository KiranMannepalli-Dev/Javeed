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
