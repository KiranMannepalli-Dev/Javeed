import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import TreatmentsSection from "../components/TreatmentsSection";
import HealthSchemesSection from "../components/HealthSchemesSection";
import ConsultationBanner from "../components/ConsultationBanner";
import TeamSection from "../components/TeamSection";
import GoogleReviewsSection from "../components/GoogleReviewsSection";
import AppointmentSection from "../components/AppointmentSection";

export default function HomePage({ onBookClick }) {
  return (
    <>
      <HeroSection onBookClick={() => onBookClick()} />
      <AboutSection />
      <TreatmentsSection onSelectTreatment={onBookClick} />
      <HealthSchemesSection onBookClick={onBookClick} />
      <ConsultationBanner onBookClick={() => onBookClick()} />
      <TeamSection />
      <GoogleReviewsSection />
      <AppointmentSection />
    </>
  );
}
