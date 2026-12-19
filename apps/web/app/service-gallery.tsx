"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function ServiceGallery({ children }: { children: ReactNode }) {
  const gallery = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  useEffect(() => {
    const list = gallery.current;
    if (!list) return;

    function updateEdges() {
      if (!list) return;
      setEdges({
        start: list.scrollLeft <= 1,
        end: list.scrollWidth - list.clientWidth - list.scrollLeft <= 1,
      });
    }

    const resize = new ResizeObserver(updateEdges);
    resize.observe(list);
    list.addEventListener("scroll", updateEdges, { passive: true });
    updateEdges();
    return () => {
      resize.disconnect();
      list.removeEventListener("scroll", updateEdges);
    };
  }, []);

  useEffect(() => {
    const list = gallery.current;
    if (!list || !("IntersectionObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reveal = new IntersectionObserver(entries => {
      const entering = entries.filter(entry => entry.isIntersecting);
      entering.forEach(({ target }, index) => {
        reveal.unobserve(target);
        if (motion.matches) return;
        const card = target as HTMLElement;
        card.style.setProperty("--card-reveal-delay", `${Math.min(index, 3) * 70}ms`);
        card.dataset.revealed = "true";
      });
    }, { threshold: 0.25 });

    for (const card of list.children) reveal.observe(card);
    return () => reveal.disconnect();
  }, []);

  function move(direction: number) {
    const list = gallery.current;
    const first = list?.children[0];
    const second = list?.children[1];
    if (!list || !first || !second) return;

    list.scrollBy({
      left: direction * (second.getBoundingClientRect().left - first.getBoundingClientRect().left),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return <>
    <h2 id="services-heading" className="landing-section-title">Our services</h2>
    <div className="relative mt-6 px-8 md:px-14">
      <ul id="service-cards" aria-label="Service cards" tabIndex={0}
        ref={gallery} className="flex snap-x snap-proximity gap-3 overflow-x-auto [scrollbar-width:none] focus-visible:outline-offset-[-2px] [&::-webkit-scrollbar]:hidden">
        {children}
      </ul>
      <div className="pointer-events-none absolute inset-x-0 inset-y-0 flex items-center justify-between">
        {([-1, 1] as const).map(direction => (
          <button key={direction} type="button"
            aria-label={direction < 0 ? "Previous service" : "Next service"}
            aria-controls="service-cards"
            disabled={direction < 0 ? edges.start : edges.end}
            onClick={() => move(direction)}
            className="gallery-arrow pointer-events-auto grid size-11 cursor-pointer place-items-center rounded-full border-2 border-white bg-brand-700 text-white shadow-md hover:bg-brand-800 active:bg-brand-950 disabled:cursor-default disabled:bg-slate-500">
            <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d={direction < 0 ? "M19 12H5m7 7-7-7 7-7" : "M5 12h14m-7-7 7 7-7 7"} />
            </svg>
          </button>
        ))}
      </div>
    </div>
  </>;
}
