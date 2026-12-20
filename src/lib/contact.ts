import { site } from '../config/site';

// WhatsApp link, optionally with a prefilled message so the clinic knows which page the visitor came from.
export const waLink = (message?: string) =>
  message ? `${site.whatsappUrl}?text=${encodeURIComponent(message)}` : site.whatsappUrl;

// "Call" buttons jump to the phone numbers in the footer (id="patna-clinic") instead of dialling.
export const callLink = '#patna-clinic';
