import { SiteFooter } from "@alammobility/ui/components";
import { bookingPhone, contactEmail } from "./contact-details";
import { brandLogoSrc, facts, name } from "./site-content";

export function MarketingFooter() {
  return <SiteFooter name={name} logoSrc={brandLogoSrc} facts={facts}>
    <div className="grid gap-6 sm:grid-cols-2">
      <nav aria-labelledby="footer-ride-links" className="grid content-start justify-items-start">
        <h2 id="footer-ride-links" className="mb-2 text-base tracking-normal">Plan a ride</h2>
        <a className="inline-flex min-h-10 items-center" href="/book">Request a Quote</a>
        <a className="inline-flex min-h-10 items-center" href="/how-it-works">How It Works</a>
        <a className="inline-flex min-h-10 items-center" href="/healthcare-facilities">Hospitals &amp; Facilities</a>
      </nav>
      <section aria-labelledby="footer-contact" className="grid content-start justify-items-start">
        <h2 id="footer-contact" className="mb-2 text-base tracking-normal">24/7 dispatch</h2>
        <div className="flex flex-wrap gap-x-4">
          <a className="inline-flex min-h-10 items-center" href={bookingPhone.href}>Call {bookingPhone.label}</a>
          <a className="inline-flex min-h-10 items-center" href={bookingPhone.smsHref}>Text</a>
        </div>
        <a className="inline-flex min-h-10 items-center break-all" href={contactEmail.href}>{contactEmail.label}</a>
        <a className="inline-flex min-h-10 items-center" href="/contact">Contact</a>
      </section>
    </div>
    <p className="border-t border-white/25 pt-5 text-sm leading-relaxed text-neutral-200 md:col-span-2">
      Alam Mobility provides non-emergency medical transportation for medically stable passengers.
      If you’re experiencing a medical emergency, call <strong className="text-white">911</strong>.
    </p>
  </SiteFooter>;
}
