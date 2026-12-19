"use client";

import Image from "next/image";
import { useState } from "react";
import type { FacilityLogo } from "./trust-content";

export function FacilityLogoStrip({ logos }: { logos: readonly FacilityLogo[] }) {
  const [paused, setPaused] = useState(false);
  const scrolling = logos.length > 4;
  const tiles = logos.map(({ name, logoSrc }) => (
    <li key={name} className="relative h-24 w-48 shrink-0 rounded-xl border border-border bg-white">
      <Image src={logoSrc} alt={name} fill unoptimized className="object-contain p-4" sizes="192px" />
    </li>
  ));

  return <div className={scrolling ? "facility-logo-strip" : undefined} data-paused={paused}>
    <div className="facility-logo-window">
      <div className="facility-logo-track">
        <ul aria-label="Facilities served" className="flex flex-wrap gap-3">{tiles}</ul>
        {scrolling && <ul aria-hidden="true" className="facility-logo-copy hidden gap-3">{tiles}</ul>}
      </div>
    </div>
    {scrolling && (
      <button type="button" onClick={() => setPaused(value => !value)}
        className="action action-secondary mt-4 motion-reduce:hidden">
        {paused ? "Resume logo scrolling" : "Pause logo scrolling"}
      </button>
    )}
  </div>;
}
