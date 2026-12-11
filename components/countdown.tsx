"use client";
import { useEffect, useState } from "react";
import { event } from "@/lib/event";

export function Countdown() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, new Date(event.start).getTime() - Date.now()));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);
  const t = left ?? 0;
  const parts = [
    ["dias", Math.floor(t / 864e5)],
    ["horas", Math.floor(t / 36e5) % 24],
    ["min", Math.floor(t / 6e4) % 60],
    ["seg", Math.floor(t / 1e3) % 60],
  ] as const;
  return (
    <div className="mt-5 flex justify-center gap-2.5" role="timer" aria-label="Contagem regressiva para a festa">
      {parts.map(([label, v]) => (
        <div key={label} className="max-w-24 flex-1 rounded-xl border border-primary/40 bg-card/80 px-1 py-3">
          <b className="block font-display text-3xl text-primary">{left === null ? "–" : v}</b>
          <span className="font-display text-[.65rem] uppercase tracking-[.2em]">{label}</span>
        </div>
      ))}
    </div>
  );
}
