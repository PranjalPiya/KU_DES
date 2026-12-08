import { CalendarDays, MapPin, Navigation } from "lucide-react";
import { conference } from "@/lib/conference";

type VenueSectionProps = {
  headingLevel?: "h1" | "h2";
};

export default function VenueSection({ headingLevel = "h2" }: VenueSectionProps) {
  const Heading = headingLevel;

  const mapQuery = encodeURIComponent(conference.venue);
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
  const mapEmbedUrl = `https://maps.google.com/maps?q=${mapQuery}&z=15&output=embed`;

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
        <a className="venue-map-button" href={mapUrl} target="_blank" rel="noreferrer">
          View on Google Maps <Navigation size={16} aria-hidden="true" />
        </a>
      </div>
      <div className="venue-map-panel">
        <iframe
          src={mapEmbedUrl}
          title="Map showing Kathmandu University in Dhulikhel, Nepal"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>

      <div className="venue-details-strip">
        <div className="venue-strip-item">
          <CalendarDays size={22} aria-hidden="true" />
          <div>
            <span>Conference dates</span>
            <strong>{conference.startDate} – {conference.endDate}</strong>
          </div>
        </div>
        <div className="venue-strip-item">
          <MapPin size={22} aria-hidden="true" />
          <div>
            <span>Location</span>
            <strong>Dhulikhel, Nepal</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
