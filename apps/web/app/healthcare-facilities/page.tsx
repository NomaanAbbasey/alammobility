import type { Metadata } from "next";
import { ActionLink } from "@alammobility/ui/components";
import { facilityPhone } from "../contact-details";
import { MarketingFooter } from "../marketing-footer";
import { MarketingHeader } from "../marketing-header";
import { name } from "../site-content";

export const metadata: Metadata = {
  title: `Hospitals & Facilities | ${name}`,
  description: "Coordinate non-emergency patient transfers, hospital discharges, and recurring rides in London and Southwestern Ontario.",
};

const facilityEmail = "ceo@alamsmobility.com";

const services = [
  ["Hospital discharges", "Arrange transportation home or to a receiving facility when a patient is ready for discharge."],
  ["Recurring dialysis and therapy", "Coordinate regular rides for dialysis, rehabilitation, and other scheduled appointments."],
  ["Inter-facility transfers", "Arrange rides between hospitals, clinics, rehabilitation centres, and long-term care homes."],
  ["Door-through-door assistance", "Tell us what support the rider needs at pickup and on arrival, including wheelchair or stretcher transport."],
];

export default function HealthcareFacilitiesPage() {
  return <div className="flex min-h-svh flex-col">
    <MarketingHeader />
    <main id="main" className="flex-1">
      <section className="bg-brand-100 py-12 md:py-20">
        <div className="shell grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="eyebrow text-brand-700">Hospitals &amp; Facilities</p>
            <h1 className="max-w-[20ch] text-[clamp(2.25rem,5vw,3.75rem)]">Patient transfers for hospitals and care facilities</h1>
            <p className="mt-4 max-w-[55ch] leading-relaxed text-muted">Coordinate non-emergency rides for patients across London and Southwestern Ontario, from discharge and inter-facility transfers to recurring dialysis and therapy appointments.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ActionLink href={facilityPhone.href}>Call Facility Coordination</ActionLink>
              <ActionLink href={`mailto:${facilityEmail}`} variant="secondary">Email Facility Coordination</ActionLink>
            </div>
          </div>
          <aside aria-labelledby="coordination-heading" className="rounded-xl border border-brand-200 bg-white p-6">
            <h2 id="coordination-heading" className="text-xl">Facility and partnership contact</h2>
            <p className="mt-2 text-muted">Khursheed Anwar Alam, CEO</p>
            <div className="mt-2 grid justify-items-start text-brand-700 underline underline-offset-4">
              <a className="inline-flex min-h-11 items-center" href={facilityPhone.href}>{facilityPhone.label}</a>
              <a className="inline-flex min-h-11 items-center break-all" href={`mailto:${facilityEmail}`}>{facilityEmail}</a>
            </div>
          </aside>
        </div>
      </section>
      <section className="shell py-12 md:py-16" aria-labelledby="facility-services">
        <h2 id="facility-services" className="landing-section-title">Transportation for your patients</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(([title, description]) => <li key={title} className="rounded-xl border border-border p-5">
            <h3 className="landing-item-title">{title}</h3>
            <p className="landing-item-copy mt-2 text-muted">{description}</p>
          </li>)}
        </ul>
      </section>
      <div className="bg-foreground py-12 text-white md:py-16">
        <div className="shell grid gap-8 md:grid-cols-3">
        <section>
          <h2 className="text-xl">Areas we serve</h2>
          <p className="mt-3 leading-relaxed text-neutral-200">London and Southwestern Ontario, including St. Thomas, Strathroy, Woodstock, and Ingersoll. Transfers to the Greater Toronto Area and the United States are available by arrangement.</p>
        </section>
        <section>
          <h2 className="text-xl">Monthly facility invoicing</h2>
          <p className="mt-3 leading-relaxed text-neutral-200">Hospitals, clinics, and care homes can contact facility coordination to set up a monthly billing account.</p>
        </section>
        <section>
          <h2 className="text-xl">Safety and staffing</h2>
          <p className="mt-3 leading-relaxed text-neutral-200">Our team is EFR-certified, with BLS and ACLS available by arrangement.</p>
        <a href="/our-vehicles#safety-compliance" className="inline-flex min-h-11 items-center text-brand-200 underline underline-offset-4">
          Safety &amp; Compliance
        </a>
        </section>
        </div>
      </div>
      <section className="shell py-12 md:py-16" aria-labelledby="request-transfer">
        <h2 id="request-transfer" className="landing-section-title">Request a patient transfer</h2>
        <p className="mt-3 max-w-[65ch] leading-relaxed text-muted">Have the pickup and destination, requested time, transport type, and a coordinator’s callback number ready. Choose “I’m a facility coordinator” in the online quote form.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <ActionLink href="/book">Request a Quote</ActionLink>
          <ActionLink href="/how-it-works" variant="secondary">How It Works</ActionLink>
        </div>
      </section>
    </main>
    <MarketingFooter />
  </div>;
}
