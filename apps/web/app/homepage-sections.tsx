"use client";

import { useEffect, useState } from "react";

type HomepageSection = { id: string; label: string; element: HTMLElement };

export function HomepageSections() {
  const [sections, setSections] = useState<HomepageSection[]>([]);
  const [active, setActive] = useState("");

  useEffect(() => {
    const entries = Array.from(document.querySelectorAll<HTMLElement>(
      "#main > [aria-labelledby], #main > .landing-hero",
    )).flatMap(element => {
      const heading = document.getElementById(element.getAttribute("aria-labelledby") ?? "hero-title");
      const label = element.classList.contains("landing-hero") ? "Home" : heading?.textContent?.trim();
      const id = element.id || heading?.id;
      return id && label ? [{ id, label, element }] : [];
    });
    setSections(entries);

    let frame = 0;
    function update() {
      frame = 0;
      const readingLine = window.innerHeight * 0.3;
      let current = entries[0];
      for (const entry of entries) {
        if (entry.element.getBoundingClientRect().top > readingLine) break;
        current = entry;
      }
      if (current) setActive(current.id);
    }
    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  if (sections.length === 0) return null;

  return <nav aria-label="On this page"
    className="fixed right-2 top-1/2 z-4 hidden -translate-y-1/2 rounded-full border border-border bg-white/95 px-0.5 py-1 shadow-sm min-[1100px]:block">
    <ul>
      {sections.map(({ id, label }) => (
        <li key={id}>
          <a href={`#${id}`} aria-label={label} aria-current={active === id ? "location" : undefined}
            className="group relative grid size-6 place-items-center rounded-full focus-visible:outline-offset-0">
            <span aria-hidden="true" className="size-2 rounded-full border border-muted group-aria-[current=location]:h-3 group-aria-[current=location]:border-brand-700 group-aria-[current=location]:bg-brand-700 motion-safe:transition-[height,background-color,border-color] motion-safe:duration-150" />
            <span aria-hidden="true" className="pointer-events-none absolute right-full mr-2 hidden whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-xs text-white group-hover:block group-focus-visible:block">{label}</span>
          </a>
        </li>
      ))}
    </ul>
  </nav>;
}
