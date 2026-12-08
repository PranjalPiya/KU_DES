import { Leaf, Mountain, Snowflake, Sprout } from "lucide-react";

const themes = [
  { label: "Mountain Ecosystems", Icon: Mountain },
  { label: "Climate Change", Icon: Leaf },
  { label: "Glaciers", Icon: Snowflake },
  { label: "Sustainability & Resilience", Icon: Sprout },
];

export default function ThemeStrip() {
  return (
    <section className="theme-strip" aria-label="Conference subject areas">
      <div className="page-container theme-grid">
        {themes.map(({ label, Icon }) => (
          <div className="theme-item" key={label}>
            <Icon size={30} strokeWidth={1.7} aria-hidden="true" />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
