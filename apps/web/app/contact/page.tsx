import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@alammobility/ui/components";
import { bookingPhone, contactEmail } from "../contact-details";
import { facts, links, name } from "../site-content";

export const metadata: Metadata = { title: "Contact | Alam Mobility" };

const contactLink = "inline-grid min-h-11 place-items-center wrap-anywhere text-brand-700 underline underline-offset-4";

export default function ContactPage() {
  return <div className="flex min-h-svh flex-col">
    <SiteHeader name={name} links={links} />
    <main id="main" className="shell grid max-w-[34rem] flex-1 content-center justify-items-center gap-4 py-16 text-center">
      <h1 className="text-[clamp(2.25rem,_5vw,_3.5rem)]">Contact Alam Mobility</h1>
      {bookingPhone || contactEmail ? <>
        <p className="text-muted">Get in touch about booking a ride or your accessibility needs.</p>
        <dl className="my-2 grid gap-3">
          {bookingPhone && <div><dt className="text-[.875rem] text-muted">Phone</dt><dd><a className={contactLink} href={bookingPhone.href}>{bookingPhone.label}</a></dd></div>}
          {contactEmail && <div><dt className="text-[.875rem] text-muted">Email</dt><dd><a className={contactLink} href={contactEmail.href}>{contactEmail.label}</a></dd></div>}
        </dl>
      </> : <p className="text-muted">Contact details are coming soon.</p>}
      <a className={contactLink} href="/how-it-works">See how booking works</a>
    </main>
    <SiteFooter name={name} facts={facts} />
  </div>;
}
