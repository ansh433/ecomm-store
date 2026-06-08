"use client";

import { useEffect, useMemo, useState } from "react";
import type { Drop } from "@/types/commerce";

type CountdownProps = {
  drop: Drop;
};

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getTimeLeft(target: string): TimeLeft {
  const distance = Math.max(0, new Date(target).getTime() - Date.now());

  return {
    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
    hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((distance / (1000 * 60)) % 60),
    seconds: Math.floor((distance / 1000) % 60)
  };
}

export function Countdown({ drop }: CountdownProps) {
  const target = drop.status === "upcoming" ? drop.releaseAt : drop.closeAt;
  const label = useMemo(() => {
    if (drop.status === "upcoming") {
      return "Release opens in";
    }

    if (drop.status === "live") {
      return "Drop closes in";
    }

    return "Drop window closed";
  }, [drop.status]);

  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(getTimeLeft(target));
    const interval = window.setInterval(() => setTimeLeft(getTimeLeft(target)), 1000);

    return () => {
      window.clearInterval(interval);
    };
  }, [target]);

  const units = [
    ["D", timeLeft?.days],
    ["H", timeLeft?.hours],
    ["M", timeLeft?.minutes],
    ["S", timeLeft?.seconds]
  ] as const;

  return (
    <div className="countdown" aria-label={label}>
      <span className="countdown__label">{label}</span>
      <div className="countdown__units">
        {units.map(([unit, value]) => (
          <span className="countdown__unit" key={unit}>
            <strong>{typeof value === "number" ? String(value).padStart(2, "0") : "--"}</strong>
            <small>{unit}</small>
          </span>
        ))}
      </div>
    </div>
  );
}
