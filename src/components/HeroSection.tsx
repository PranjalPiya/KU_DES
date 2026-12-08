import Link from "next/link";
import { CalendarDays, MapPin, Mountain } from "lucide-react";
import { heroImage } from "@/lib/conference";

export default function HeroSection() {
  return (
    <section className="hero-section" id="home">
      {/* The photograph fills the whole hero se
      ction. */}
      <div
        className="hero-background"
        style={{ backgroundImage: `url("${heroImage}")` }}
        role="img"
        aria-label="Snow-covered Himalayan mountain landscape"
      />

      {/* A dark gradient makes the white text readable. */}
      <div className="hero-overlay" aria-hidden="true" />

      {/* Keep the content in the same centered width as the rest of the site. */}
      <div className="hero-content page-container">
        <div className="hero-copy-inner">
          <Mountain
            className="hero-mountain-icon"
            size={46}
            strokeWidth={1.5}
            aria-hidden="true"
          />

          <p className="hero-eyebrow">INTERNATIONAL CONFERENCE ON</p>

          <h1>
            Sustaining Mountain
            <br />
            Ecosystems Amid
            <br />
            <span>Climate Change</span>
          </h1>

          <p className="hero-tagline">Celebrating World Day for Glaciers</p>

          {/* Conference date and venue are kept together for easy scanning. */}
          <div className="hero-details">
            <div className="hero-detail">
              <CalendarDays size={21} aria-hidden="true" />
              <span>21–23 March 2027</span>
            </div>

            <div className="hero-detail">
              <MapPin size={22} aria-hidden="true" />
              <span>
                Kathmandu University,
                <br />
                Dhulikhel, Nepal
              </span>
            </div>
          </div>

          {/* Send visitors to the dedicated registration page. */}
          <Link
            className="button button-primary hero-register-button"
            href="/registration"
          >
            Registration Information
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
