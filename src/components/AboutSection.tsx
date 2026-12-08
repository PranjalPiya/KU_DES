import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { heroImage } from "@/lib/conference";

type AboutSectionProps = {
  headingLevel?: "h1" | "h2";
};

export default function AboutSection({ headingLevel = "h2" }: AboutSectionProps) {
  const Heading = headingLevel;

  return (
    <section className="about-section section-space page-container" id="about">
      <div className="about-image-column">
        <div
          className="about-image"
          role="img"
          aria-label="Snow-covered Himalayan mountains, reflecting the conference focus on mountain ecosystems and climate change"
          style={{ backgroundImage: `url("${heroImage}")` }}
        />
      </div>

      <div className="about-copy">
        <p className="section-kicker">ABOUT THE EVENT</p>
        <Heading>About the Conference</Heading>
        <p>
          The International Conference on Sustaining Mountain Ecosystems Amid
          Climate Change is hosted by the Department of Environmental Science,
          Kathmandu University, jointly organised with ICIMOD and in
          collaboration with The Small Earth Nepal.
        </p>
        <p>
          The conference will provide a space to share knowledge and discuss
          approaches to sustaining mountain ecosystems amid a changing climate.
        </p>
        <Link className="text-link" href="/contact">
          Get in touch <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
