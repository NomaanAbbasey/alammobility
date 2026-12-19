import { ActionLink, Hero } from "@alammobility/ui/components";

import { safetyStandards } from "./site-content";
import { bookingPhone } from "./contact-details";
import { MarketingHeader } from "./marketing-header";
import { MarketingFooter } from "./marketing-footer";
import { ServiceGallery } from "./service-gallery";
import { RideMessages } from "./ride-messages";
import { TrustSections } from "./trust-sections";
import { HomepageSections } from "./homepage-sections";

const services = [
  ["Wheelchair transfers", "Accessible transport for standard, power, and bariatric wheelchairs.", "M12 3a1 1 0 1 0 0 .01M11 7l1 7h5l3 5h2M12 10h5M8 12a5 5 0 1 0 7 5"],
  ["Stretcher service", "Lying-down transport and bed-to-bed assistance.", "M3 8v5h18V9H9l-4-3H3v2m2 5 5 6m9-6-5 6M7 21a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm10 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"],
  ["Bariatric transfers", "Transport with bariatric wheelchairs or stretchers, arranged around the rider’s needs.", "M4 9h16v5H4zM5 14v4m14-4v4M3 21h18M3 4h18M6 1 3 4l3 3m12-6 3 3-3 3"],
  ["Hospital transfers", "Coordinated hospital discharges and transfers between facilities.", "M5 21V7h14v14M3 21h18m-11 0v-4h4v4M12 2v8m-4-4h8M8 13h1m6 0h1"],
  ["Cardiac monitoring", "Cardiac monitoring and defibrillator support by arrangement.", "M3 5h18v13H3zM5 12h3l2-4 3 7 2-3h4m-9 9h4"],
  ["Long-term care and rehab", "Transfers to and from care homes and rehabilitation facilities.", "M3 11 12 3l9 8m-2-1v11H5V10m3 4c0-2 3-3 4-1 1-2 4-1 4 1 0 2-4 4-4 4s-4-2-4-4Z"],
  ["Medical appointments", "Rides for appointments and dialysis, with wait-and-return options.", "M4 5h16v16H4zM8 3v4m8-4v4M4 9h16m-8 3v6m-3-3h6"],
  ["Rides home", "Assisted transportation home from hospitals and clinics.", "M3 11 12 3l9 8m-2-1v11H5V10m3 6h8m-3-3 3 3-3 3"],
  ["Toronto Pearson transfers", "Accessible and stretcher rides to and from Toronto Pearson airport.", "m3 11 7 1 7-7c2-2 4-2 4 0 0 1-1 2-2 3l-4 4 2 8-2 1-4-6-4 4-2-1 2-4-5-2z"],
  ["Canada–USA transfers", "Cross-border stretcher transfers by arrangement.", "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-9 9h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z"],
];
const bookingSteps = [
  ["Plan your ride", "Choose your pickup, destination, and time. Tell us about any assistance you need and whether you’d like a return ride.", "Pickup"],
  ["Request a quote", "Review your trip and send the draft from your email app. Dispatch will reply with a flat-rate quote within 15 minutes.", ""],
  ["Confirm your ride", "Accept the quote and wait for dispatch to confirm availability. Your driver will meet you at the agreed pickup point.", "Destination"],
];

const questions = [
  ["How do I book a ride?", <>Call or text {bookingPhone.label} any time, or <a className="underline" href="/book">request a quote online</a>. We reply to texts and online quote requests within 15 minutes. For same-day rides, please call.</>],
  ["How much does a ride cost?", "We provide an upfront, flat-rate quote based on the distance, transport type, and assistance needed."],
  ["What kinds of rides can I book?", <>We offer wheelchair, stretcher, and bariatric transfers, with additional assistance by arrangement. <a className="underline" href="#services">See our services</a>.</>],
  ["Are your staff trained and background-checked?", "Our team is EFR-certified, with BLS and ACLS available by arrangement. Drivers hold Vulnerable Sector Checks and receive wheelchair assistance training."],
  ["How can I pay?", "We accept credit and debit cards, Interac e-Transfer, and cash. Monthly invoicing is available for healthcare facilities."],
  ["Can I claim reimbursement?", "We can provide an itemized receipt for private insurance or Veterans Affairs claims. Check with your plan about what it covers."],
  ["Do you travel outside London?", "Yes. We serve Southwestern Ontario and can arrange longer trips, including Toronto Pearson and Canada–USA stretcher transfers. Call dispatch to discuss your route."],
  ["Can a family member or caregiver ride along?", "Let dispatch know when you request a quote so we can check seating and reserve a spot."],
  ["Is Alam Mobility an emergency ambulance service?", "We provide non-emergency medical transportation for medically stable passengers. In a medical emergency, call 911."],
] as const;

export default function Home() {
  return <div className="landing">
    <MarketingHeader />
    <HomepageSections />
    <main id="main">
      <div className="landing-hero">
        <Hero eyebrow="London & Southwestern Ontario"
          title={<>Accessible rides.<br /><span className="text-primary">Confident care.</span></>}
          description={<RideMessages />}
          bookingHref="/book" bookingLabel="Book a Ride" phoneHref={bookingPhone.href} phoneLabel="Call Dispatch 24/7" />
      </div>
      <section aria-labelledby="safety-heading" className="border-y border-brand-200 bg-brand-100 py-12 md:py-16">
        <div className="shell">
          <h2 id="safety-heading" className="landing-section-title mb-6">Safety &amp; Compliance</h2>
          <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {safetyStandards.map(({ title, description }) => (
              <li key={title} className="bg-white p-5">
                <h3 className="landing-item-title mb-2">{title}</h3>
                <p className="landing-item-copy text-muted">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section aria-labelledby="booking-steps" className="bg-foreground py-12 text-white md:py-16">
        <div className="shell">
          <h2 id="booking-steps" className="landing-section-title">How it works</h2>
          <ol className="booking-route relative mt-8 grid gap-y-8 md:grid-cols-3">
            {bookingSteps.map(([title, description, stop], index) => (
              <li key={title} className="relative flex gap-4 md:flex-col md:pr-8">
                <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-brand-400 bg-foreground font-semibold">{index + 1}</span>
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-brand-200 md:min-h-4" aria-hidden={!stop}>{stop}</p>
                  <h3 className="landing-item-title">{title}</h3>
                  <p className="landing-item-copy mt-2 max-w-[40ch] text-neutral-300">{description}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ActionLink href="/book">Request a Quote</ActionLink>
            <a className="inline-flex min-h-11 items-center underline underline-offset-4" href="/how-it-works">View booking instructions</a>
          </div>
        </div>
      </section>
      <section id="services" aria-labelledby="services-heading" className="scroll-mt-28 bg-white py-12 md:py-16">
        <div className="shell">
          <ServiceGallery>
          {services.map(([title, description, icon]) => <li key={title}
            className="w-[min(78%,17rem)] shrink-0 snap-start rounded-xl border border-border bg-white p-5 lg:w-[calc((100%_-_2.25rem)/4)]">
            <span className="mb-4 grid size-14 place-items-center rounded-lg bg-brand-100 text-brand-700">
              <svg aria-hidden="true" className="size-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d={icon} />
              </svg>
            </span>
            <h3 className="landing-item-title">{title}</h3>
            <p className="landing-item-copy mt-2 text-muted">{description}</p>
          </li>)}
          </ServiceGallery>
        </div>
      </section>
      <TrustSections />
      <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-28 border-t border-brand-200 bg-brand-100 py-12 md:py-16">
        <div className="shell max-w-[46rem]">
          <h2 id="faq-heading" className="landing-section-title text-center">Frequently asked questions</h2>
          <p className="mt-3 text-center text-muted">Still have a question? <a className="underline" href={bookingPhone.href}>Call</a> or <a className="underline" href={bookingPhone.smsHref}>text</a> {bookingPhone.label}.</p>
          <div className="mt-6 grid gap-3">
            {questions.map(([question, answer]) => <details key={question} className="faq-item group rounded-xl border border-border bg-white">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">
                {question}
                <svg aria-hidden="true" className="size-4 shrink-0 text-brand-700" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M2 8h12" />
                  <path className="faq-icon-stem" d="M8 2v12" />
                </svg>
              </summary>
              <p className="landing-item-copy px-4 pb-4 text-muted">{answer}</p>
            </details>)}
          </div>
        </div>
      </section>
      <section aria-labelledby="quote-heading" className="bg-brand-700 py-12 text-center text-white md:py-16">
        <div className="shell">
          <h2 id="quote-heading" className="landing-section-title">Request a ride quote</h2>
          <p className="mx-auto mt-3 mb-6 max-w-[55ch] leading-relaxed text-white">We reply to texts and online quote requests within 15 minutes. For a same-day ride, call dispatch.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <ActionLink href="/book" variant="secondary">Request a Quote</ActionLink>
            <ActionLink href={bookingPhone.href} variant="quiet">Call Dispatch</ActionLink>
          </div>
        </div>
      </section>
    </main>
    <MarketingFooter />
  </div>;
}
