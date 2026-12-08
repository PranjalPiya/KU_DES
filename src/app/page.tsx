import HeroSection from "@/components/HeroSection";
import ThemeStrip from "@/components/ThemeStrip";
import AboutSection from "@/components/AboutSection";
import RegistrationSection from "@/components/RegistrationSection";
import Countdown from "@/components/Countdown";
import VenueSection from "@/components/VenueSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <ThemeStrip />
      <AboutSection />
      <RegistrationSection />
      <div className="page-container countdown-container">
        <Countdown />
      </div>
      <VenueSection />
    </main>
  );
}
