"use client";

import { useEffect, useState } from "react";

const messages = [
  "Wheelchair-accessible medical rides",
  "Hospital discharges and rides home",
  "Stretcher and bariatric transfers",
  "Dialysis and recurring appointments",
  "Long-distance medical transfers",
];

export function RideMessages() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (paused || reduced) return;
    const timer = window.setInterval(() => setIndex(current => (current + 1) % messages.length), 5500);
    return () => window.clearInterval(timer);
  }, [paused, reduced]);

  return <span className="flex min-h-[3em] items-center gap-2">
    <span className="sr-only">Non-emergency medical transportation for appointments, hospital discharges, and long-distance trips.</span>
    <span aria-hidden="true" className="grid">
      {messages.map((message, position) => (
        <span key={message} className="col-start-1 row-start-1 self-center motion-safe:transition-[opacity,translate] motion-safe:duration-500"
          style={{ opacity: index === position ? 1 : 0, translate: index === position ? "0" : "0 6px" }}>
          {message}
        </span>
      ))}
    </span>
    {!reduced && <button type="button" aria-label={paused ? "Play service descriptions" : "Pause service descriptions"}
      onClick={() => setPaused(value => !value)}
      className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-brand-100 motion-reduce:hidden">
      <svg aria-hidden="true" className="size-7 rounded-full border border-border bg-white/80 p-1.5" viewBox="0 0 16 16" fill="currentColor">
        <path d={paused ? "M3 1v14l11-7Z" : "M3 2h3v12H3zm7 0h3v12h-3z"} />
      </svg>
    </button>}
  </span>;
}
