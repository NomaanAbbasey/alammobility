import type { Metadata } from "next";
import { MarketingFooter } from "../marketing-footer";
import { bookingPhone, contactEmail } from "../contact-details";
import { name } from "../site-content";
import { MarketingHeader } from "../marketing-header";

export const metadata: Metadata = { title: `Contact | ${name}` };

const contactLink = "inline-grid min-h-11 place-items-center wrap-anywhere text-brand-700 underline underline-offset-4";

export default function ContactPage() {
  return <div className="flex min-h-svh flex-col">
    <MarketingHeader />
    <main id="main" className="shell grid max-w-[34rem] flex-1 content-center justify-items-center gap-4 py-16 text-center">
      <h1 className="text-[clamp(2.25rem,_5vw,_3.5rem)]">Contact {name}</h1>
      <p className="text-muted">Get in touch about booking a ride or your accessibility needs.</p>
      <dl className="my-2 grid gap-3">
        <div><dt className="text-[.875rem] text-muted">24/7 dispatch</dt><dd><a className={contactLink} href={bookingPhone.href}>{bookingPhone.label}</a></dd></div>
        <div><dt className="text-[.875rem] text-muted">Email</dt><dd><a className={contactLink} href={contactEmail.href}>{contactEmail.label}</a></dd></div>
      </dl>
      <a className={contactLink} href="/how-it-works">See how booking works</a>
    </main>
    <MarketingFooter />
  </div>;
}
