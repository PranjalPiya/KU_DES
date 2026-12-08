"use client";

import { useEffect, useState } from "react";
import { CalendarDays } from "lucide-react";
import { conference } from "@/lib/conference";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

// Calculate the time remaining until the conference begins.
function getTimeLeft(): TimeLeft {
  const difference = new Date(conference.countdownTarget).getTime() - Date.now();
  const totalSeconds = Math.max(0, Math.floor(difference / 1000));

  return {
    days: Math.floor(totalSeconds / (60 * 60 * 24)),
    hours: Math.floor((totalSeconds % (60 * 60 * 24)) / (60 * 60)),
    minutes: Math.floor((totalSeconds % (60 * 60)) / 60),
    seconds: totalSeconds % 60,
  };
}

const timeUnits: { key: keyof TimeLeft; label: string }[] = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Seconds" },
];

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    // Start the timer after the page loads to avoid server/client time differences.
    const updateCountdown = () => setTimeLeft(getTimeLeft());
    updateCountdown();

    const timerId = window.setInterval(updateCountdown, 1000);
    return () => window.clearInterval(timerId);
  }, []);

  return (
    <section className="countdown-section" aria-label="Conference countdown">
      <div className="countdown-heading">
        <CalendarDays size={23} aria-hidden="true" />
        <h2>Conference Countdown</h2>
      </div>

      {timeLeft ? (
        <div className="countdown-grid">
          {timeUnits.map(({ key, label }) => (
            <div className="countdown-unit" key={key}>
              <span className="countdown-number">{String(timeLeft[key]).padStart(2, "0")}</span>
              <span className="countdown-label">{label}</span>
            </div>
          ))}
        </div>
      ) : (
        <p className="countdown-loading">Calculating time remaining…</p>
      )}
      <p className="countdown-note">Counting down to 21 March 2027 · Nepal time</p>
    </section>
  );
}
