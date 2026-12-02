"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function OfferCountdown({ endDate, className }: { endDate: string; className?: string }) {
  const [remaining, setRemaining] = useState<{ days: number; hours: number; minutes: number; seconds: number } | null>(null);

  useEffect(() => {
    function update() {
      const diff = new Date(endDate).getTime() - Date.now();
      if (diff <= 0) {
        setRemaining(null);
        return;
      }
      setRemaining({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    }
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [endDate]);

  if (!remaining) return <span className={cn("text-sm font-semibold text-red-600", className)}>Offer ended</span>;

  const units = [
    { label: "Days", value: remaining.days },
    { label: "Hours", value: remaining.hours },
    { label: "Min", value: remaining.minutes },
    { label: "Sec", value: remaining.seconds },
  ];

  return (
    <div className={cn("flex items-center gap-2", className)}>
      {units.map((unit) => (
        <div key={unit.label} className="rounded-lg bg-brand-dark px-2.5 py-1.5 text-center text-white">
          <p className="text-sm font-bold leading-none">{String(unit.value).padStart(2, "0")}</p>
          <p className="mt-0.5 text-[10px] uppercase tracking-wide text-white/60">{unit.label}</p>
        </div>
      ))}
    </div>
  );
}
