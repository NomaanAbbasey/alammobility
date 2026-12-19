export const quoteEmail = "info@alamsmobility.com";
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || quoteEmail;

const phone = "+12264487555";
export const bookingPhone = { label: "(226) 448-7555", href: `tel:${phone}`, smsHref: `sms:${phone}` };
export const facilityPhone = { label: "(647) 825-4359", href: "tel:+16478254359" };
export const contactEmail = { label: email, href: `mailto:${email}` };
