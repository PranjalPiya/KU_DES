import { FileText } from "lucide-react";

type RegistrationSectionProps = {
  headingLevel?: "h1" | "h2";
};

export default function RegistrationSection({ headingLevel = "h2" }: RegistrationSectionProps) {
  const Heading = headingLevel;

  return (
    <section className="registration-section page-container" id="registration">
      <div className="registration-title">
        <FileText size={34} strokeWidth={1.7} aria-hidden="true" />
        <Heading>Registration</Heading>
      </div>
      <div className="registration-message">
        <p>Registration information will be announced by the organisers.</p>
        <span>Please check this page for future updates.</span>
      </div>
      <span className="registration-status">Coming soon</span>
    </section>
  );
}
