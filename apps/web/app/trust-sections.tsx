import Image from "next/image";
import { trustContent } from "./trust-content";
import { FacilityLogoStrip } from "./facility-logo-strip";

export function TrustSections() {
  const { facilityLogos, teamProfiles, testimonials } = trustContent;

  return <>
    {facilityLogos.length > 0 && (
      <section aria-labelledby="facilities-served" className="bg-white py-12 md:py-16">
        <div className="shell">
          <h2 id="facilities-served" className="landing-section-title">Facilities we serve</h2>
          <div className="mt-6"><FacilityLogoStrip logos={facilityLogos} /></div>
        </div>
      </section>
    )}
    {teamProfiles.length > 0 && (
      <section aria-labelledby="team-heading" className="bg-foreground py-12 text-white md:py-16">
        <div className="shell">
          <h2 id="team-heading" className="landing-section-title">Meet the team</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {teamProfiles.map(({ name, role, bio, photoSrc }) => (
              <li key={name} className="rounded-xl border border-white/25 p-5">
                {photoSrc && <Image src={photoSrc} alt="" width={96} height={96} unoptimized
                  className="mb-4 size-24 rounded-full object-cover" />}
                <h3 className="landing-item-title">{name}</h3>
                <p className="text-brand-200">{role}</p>
                <p className="landing-item-copy mt-3 text-neutral-200">{bio}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    )}
    {testimonials.length > 0 && (
      <section aria-labelledby="testimonials-heading" className="bg-brand-100 py-12 md:py-16">
        <div className="shell">
          <h2 id="testimonials-heading" className="landing-section-title">What riders and families say</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map(({ quote, attribution, sourceUrl }) => (
              <figure key={quote} className="flex flex-col justify-between gap-4 rounded-xl border border-border border-l-4 border-l-primary bg-white p-5">
                <blockquote className="landing-item-copy"><p>“{quote}”</p></blockquote>
                <figcaption className="text-sm font-semibold">
                  {sourceUrl ? <a href={sourceUrl} className="text-brand-700 underline underline-offset-4">{attribution}</a> : attribution}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    )}
  </>;
}
