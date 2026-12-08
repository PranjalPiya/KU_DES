import { Mail, MapPin } from "lucide-react";
import { conference } from "@/lib/conference";

export default function ContactPage() {
  return (
    <main className="content-page contact-page">
      <div className="page-container">
        <section className="contact-content" aria-labelledby="contact-title">
          <p className="contact-kicker">GET IN TOUCH</p>
          <h1 id="contact-title">Contact the organisers</h1>
          <p className="contact-intro">
            Official contact details will be shared by the conference organisers.
            Please check back for updates.
          </p>

          <div className="contact-details">
            <div className="contact-detail">
              <Mail size={22} aria-hidden="true" />
              <div>
                <h2>Official contact</h2>
                <p>Contact information will be published here.</p>
              </div>
            </div>

            <div className="contact-detail">
              <MapPin size={22} aria-hidden="true" />
              <div>
                <h2>Conference venue</h2>
                <p>{conference.venue}</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
