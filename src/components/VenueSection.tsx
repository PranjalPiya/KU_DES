import { MapPin, Navigation } from "lucide-react";
import { conference } from "@/lib/conference";

type VenueSectionProps = {
  headingLevel?: "h1" | "h2";
};

export default function VenueSection({ headingLevel = "h2" }: VenueSectionProps) {
  const Heading = headingLevel;

  // This map search opens Google Maps without needing an API key.
  const mapUrl = "https://www.google.com/maps/search/?api=1&query=Kathmandu+University+Dhulikhel+Nepal";

  return (
    <section className="venue-section section-space page-container" id="venue">
      <div className="venue-copy">
        <p className="section-kicker">PLAN YOUR VISIT</p>
        <Heading>Venue &amp; Travel</Heading>
        <div className="venue-address">
          <MapPin size={24} aria-hidden="true" />
          <div>
            <h3>{conference.venue}</h3>
            <p>The conference will take place at Kathmandu University in Dhulikhel, Nepal.</p>
          </div>
        </div>
        <a className="button button-outline" href={mapUrl} target="_blank" rel="noreferrer">
          View on Google Maps <Navigation size={16} aria-hidden="true" />
        </a>
      </div>
      <div className="venue-photo-panel">
        <div className="venue-photo-label">Venue information</div>
      </div>
    </section>
  );
}
