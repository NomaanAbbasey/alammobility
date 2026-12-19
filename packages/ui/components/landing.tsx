import type { ReactNode } from "react";
import { ActionLink } from "./primitives";
import { MobileNavigation } from "./mobile-navigation";

function Wordmark({ name, logoSrc }: { name: string; logoSrc?: string }) {
  return <a href="/" className="wordmark">
    {logoSrc && <img src={logoSrc} alt="" width={32} height={32} />}
    {name}
  </a>;
}

export function SiteHeader({
  name,
  logoSrc,
  links = [],
  primaryHref,
  callHref,
  callLabel = "Call now",
}: {
  name: string;
  logoSrc?: string;
  links?: { href: string; label: string }[];
  primaryHref?: string;
  callHref?: string;
  callLabel?: string;
}) {
  return (
    <header className="site-header-bar">
      <div className="site-header shell">
        <Wordmark name={name} logoSrc={logoSrc} />
        {links.length > 0 && (
          <>
            <nav className="desktop-nav" aria-label="Main navigation">
              {links.map((link) => link.href === primaryHref ? (
                <ActionLink key={link.href} href={link.href}>{link.label}</ActionLink>
              ) : (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
              {callHref && <ActionLink href={callHref} variant={primaryHref ? "secondary" : "primary"}>{callLabel}</ActionLink>}
            </nav>
            <MobileNavigation name={name} links={links} />
          </>
        )}
      </div>
    </header>
  );
}

export function SiteFooter({
  name,
  logoSrc,
  facts = [],
  children,
}: {
  name: string;
  logoSrc?: string;
  facts?: readonly string[];
  children?: ReactNode;
}) {
  return (
    <footer className="site-footer bg-foreground text-white">
      <div className="shell grid gap-8 py-10 md:grid-cols-[1fr_1.5fr] md:py-12">
        <div>
          <Wordmark name={name} logoSrc={logoSrc} />
          {facts.length > 0 && (
            <ul aria-label="Service facts" className="mt-3 grid gap-1 text-sm leading-relaxed text-neutral-200">
              {facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          )}
        </div>
        {children}
      </div>
    </footer>
  );
}

export function Hero({
  eyebrow,
  title,
  description,
  bookingHref,
  bookingLabel = "Book a ride",
  phoneHref,
  phoneLabel = "Call to book",
}: {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  bookingHref: string;
  bookingLabel?: string;
  phoneHref?: string;
  phoneLabel?: string;
}) {
  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1 id="hero-title">{title}</h1>
        <p className="hero-description">{description}</p>
        <div className="hero-actions">
          <ActionLink href={bookingHref}>{bookingLabel}</ActionLink>
          <ActionLink variant="quiet" href={phoneHref ?? "#phone-booking"}>
            {phoneLabel}
          </ActionLink>
        </div>
      </div>
    </section>
  );
}

export function ServiceInfo({
  summary,
  children,
}: {
  summary: string;
  children: ReactNode;
}) {
  return (
    <section aria-label="Service information" className="service-info shell">
      <p>{summary}</p>
      {children}
    </section>
  );
}

export function ContentPage({
  title,
  intro,
  children,
  wide,
}: {
  title: string;
  intro: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <main
      id="main"
      className={
        wide ? "content-page content-page-wide shell" : "content-page shell"
      }
    >
      <h1>{title}</h1>
      <p className="content-intro">{intro}</p>
      {children}
    </main>
  );
}
