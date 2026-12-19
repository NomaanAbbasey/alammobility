"use client";

import { useEffect, useId, useRef } from "react";

export function MobileNavigation({ name, links }: {
  name: string;
  links: { href: string; label: string }[];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();

  useEffect(() => {
    const desktop = window.matchMedia("(width > 900px)");
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) dialog.current?.close();
    }
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return <div className="mobile-menu">
    <button type="button" className="mobile-menu-trigger" aria-label="Open menu" aria-haspopup="dialog"
      aria-controls={id} onClick={() => dialog.current?.showModal()}>
      <span aria-hidden="true" className="mobile-menu-icon"><span /><span /><span /></span>
    </button>
    <dialog ref={dialog} id={id} aria-labelledby={id + "-title"} className="mobile-menu-sheet"
      onClick={event => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}>
      <div className="mobile-menu-content">
        <div className="mobile-menu-heading">
          <h2 id={id + "-title"}>{name}</h2>
          <button type="button" aria-label="Close menu" className="mobile-menu-trigger"
            onClick={() => dialog.current?.close()}>×</button>
        </div>
        <nav className="mobile-menu-links" aria-label="Main navigation">
          {links.map(link => <a key={link.href} href={link.href} onClick={() => dialog.current?.close()}>{link.label}</a>)}
        </nav>
      </div>
    </dialog>
  </div>;
}
