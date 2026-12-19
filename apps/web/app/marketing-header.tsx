import { SiteHeader } from "@alammobility/ui/components";
import { bookingPhone, contactEmail } from "./contact-details";
import { brandLogoSrc, links, name } from "./site-content";

const quickContacts = [
  { label: "Book Ride", href: "/book", icon: "M5 4h14v16H5zM8 2v4m8-4v4M5 9h14m-11 5 2 2 5-5" },
  { label: "Call", href: bookingPhone.href, icon: "M22 16.9v3a2 2 0 0 1-2.2 2 18 18 0 0 1-7.9-2.8 18 18 0 0 1-5.5-5.5 18 18 0 0 1-2.8-8A2 2 0 0 1 5.6 3h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.5 2l-1.3 1.3a14 14 0 0 0 5.5 5.5l1.3-1.3a2 2 0 0 1 2-.5l2.2.4a2 2 0 0 1 1.7 1.8Z" },
  { label: "Text", href: bookingPhone.smsHref, icon: "M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-5.5a9 9 0 0 1-.9-4A8.5 8.5 0 0 1 12.5 3h.5a8.5 8.5 0 0 1 8 8v.5Z" },
  { label: "Email", href: contactEmail.href, icon: "M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm-2 2 10 7L22 7" },
];

export function MarketingHeader() {
  return <>
    <SiteHeader name={name} logoSrc={brandLogoSrc} links={links} primaryHref="/book" callHref={bookingPhone.href} callLabel="Call Dispatch" />
    <nav className="mobile-contact-bar" aria-label="Quick actions">
      <ul className="grid grid-cols-4 divide-x divide-border">
        {quickContacts.map(({ label, href, icon }, index) => <li key={label}>
          <a href={href} className={`quick-action flex h-14 flex-col items-center justify-center gap-1 text-xs font-semibold focus-visible:outline-offset-[-4px] ${index === 0 ? "bg-primary text-primary-foreground active:bg-brand-800" : "text-brand-700 hover:bg-brand-100 active:bg-brand-200"}`}>
            <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={icon} /></svg>
            {label}
          </a>
        </li>)}
      </ul>
    </nav>
  </>;
}
