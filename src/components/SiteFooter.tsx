import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { conference } from "@/lib/conference";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-container footer-content">
        <div className="footer-conference">
          <p className="footer-kicker">INTERNATIONAL CONFERENCE ON</p>
          <h2>Sustaining Mountain Ecosystems Amid <span>Climate Change</span></h2>
          <p className="footer-host">Hosted by Department of Environmental Science, Kathmandu University</p>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>
          <p><MapPin size={17} aria-hidden="true" /> {conference.venue}</p>
          <p><Mail size={17} aria-hidden="true" /> Official contact details will be published here.</p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/registration">Registration</Link>
          <Link href="/venue">Venue &amp; Travel</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
      <div className="footer-bottom">
        © 2027 Department of Environmental Science, Kathmandu University.
      </div>
    </footer>
  );
}
