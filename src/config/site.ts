// Shared site data: contact details, navigation and footer links.
// Single source for header, footer and pages. Keep URLs as in the live WordPress site.
// Clinic phone numbers and the WhatsApp link live in src/content/settings.json (the same in every language);
// the address, footer text and booking label live in src/content/<lang>/settings.json. Both are
// editable in the CMS (/cms/). Menu and link labels are in src/i18n/<lang>.json under "nav".
import siteConfig from '../i18n/site.json';
import settings from '../content/settings.json';

// Phone numbers per clinic: the one place they are set (src/content/settings.json, one per line, no +91).
// The footer, the Contact page and the search-engine data all read them from here (PhoneList.astro shows them).
const lines = (s: string) => s.split('\n').map((n) => n.trim()).filter(Boolean);
export type ClinicKey = 'patna' | 'purnia';
export const clinicPhones: Record<ClinicKey, string[]> = {
  patna: lines(settings.patnaPhones),
  purnia: lines(settings.purniaPhones),
};
// "9231421482" -> "92314 21482"
export const formatPhone = (n: string) => `${n.slice(0, 5)} ${n.slice(5)}`;
export const telHref = (n: string) => `tel:+91${n}`;

// Google Maps place id per clinic (the cid= number in the place's Google Maps link), also set in
// src/content/settings.json. When set, maps and "Get directions" open that exact place; when empty, they search the address.
export const clinicMapCid: Record<ClinicKey, string> = {
  patna: settings.patnaMapCid.trim(),
  purnia: settings.purniaMapCid.trim(),
};
export const directionsHref = (clinic: ClinicKey, address: string) =>
  clinicMapCid[clinic]
    ? `https://www.google.com/maps?cid=${clinicMapCid[clinic]}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
export const mapEmbedSrc = (clinic: ClinicKey, query: string) =>
  clinicMapCid[clinic]
    ? `https://maps.google.com/maps?cid=${clinicMapCid[clinic]}&z=15&output=embed`
    : `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

export const site = {
  name: 'Raghavan Naturopathy',
  brandName: 'RAGHAVAN NATUROPATHY',
  // This site's domain (src/i18n/site.json: English .com, Hindi .in).
  domain: siteConfig.sites[siteConfig.lang as 'en' | 'hi'],
  whatsappUrl: settings.whatsappUrl,
} as const;

// key: the label's key in src/i18n/<lang>.json, under "nav".
export interface NavLink {
  key: string;
  href: string;
}

// Header "Diseases" dropdown and footer list, in display order. Labels are in src/i18n/en.json (nav).
export const diseaseNav: NavLink[] = [
  { key: 'kidney', href: '/kidney/' },
  { key: 'cancer', href: '/cancer/' },
  { key: 'diabetes', href: '/diabetes/' },
  { key: 'sexology', href: '/sexology/' },
  { key: 'autoimmune', href: '/autoimmune-diseases/' },
  { key: 'heart', href: '/heart-diseases/' },
  { key: 'neurology', href: '/neurology/' },
  { key: 'digestive', href: '/digestive/' },
];

export const mainNav: NavLink[] = [
  { key: 'home', href: '/' },
  { key: 'contact', href: '/contact/' },
  { key: 'about', href: '/about/' },
];

export const footerLinks: NavLink[] = [
  { key: 'home', href: '/' },
  { key: 'about', href: '/about/' },
  { key: 'contact', href: '/contact/' },
  { key: 'privacyPolicy', href: '/privacy-policy/' },
  { key: 'medicalDisclaimer', href: '/medical-disclaimer/' },
];

export const socialLinks = [
  { label: 'Facebook', href: 'https://www.facebook.com/raghavannaturopathy/' },
  { label: 'Instagram', href: 'https://www.instagram.com/raghavannaturopathypatna/' },
  { label: 'YouTube', href: 'https://www.youtube.com/@RaghavanNaturopathyPatna' },
  { label: 'WhatsApp', href: settings.whatsappUrl },
] as const;

// Clinic locations for search engines (schema.org MedicalClinic, on Home and Contact; see
// BaseLayout.astro). Addresses as on the Contact page (src/content/<lang>/pages/contact.json).
// Opening hours are not added: the owner has not given them (docs/plan/08-site-improvement-plan.md, D6).
export const clinics = [
  {
    name: 'Raghavan Naturopathy, Patna',
    telephone: `+91${clinicPhones.patna[0]}`,
    streetAddress: 'Vedant Hospital, House No. 5, Near Bandhan Bank, Devi Asthan Road, New Harni Chak, Anisabad',
    addressLocality: 'Patna',
    postalCode: '800002',
  },
  {
    name: 'Raghavan Naturopathy, Purnia',
    telephone: clinicPhones.purnia[0] ? `+91${clinicPhones.purnia[0]}` : undefined,
    streetAddress: 'Naka Chawk, Kasba Road, Purnia City',
    addressLocality: 'Purnia',
    postalCode: '854302',
  },
] as const;
