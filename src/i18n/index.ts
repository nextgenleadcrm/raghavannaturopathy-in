// Languages and interface text (buttons, labels, menu, footer).
// Each language is its own site on its own domain (docs/plan/12-hindi-site-split.md): English at
// raghavannaturopathy.com (repo raghavannaturopathy-com), Hindi at raghavannaturopathy.in (repo
// raghavannaturopathy-in). Both repos share this code; ./site.json says which language this one builds.
// Page text lives in src/content/<lang>/; the short interface text used by components lives in
// src/i18n/<lang>.json, with the same keys in every language. Hindi is the source.
import { url } from '../lib/url';
import site from './site.json';

// Each language's site. EN_SITE_URL and HI_SITE_URL change them at build time (a test address).
const env = (name: string) => (typeof process !== 'undefined' ? process.env[name] : undefined);
export const languages = {
  en: { name: 'English', site: env('EN_SITE_URL') || site.sites.en },
  hi: { name: 'हिन्दी', site: env('HI_SITE_URL') || site.sites.hi },
} as const;

export type Lang = keyof typeof languages;
// The language this site builds.
export const siteLang = site.lang as Lang;
// The language visitors and search engines get first (hreflang x-default).
export const defaultLang: Lang = 'en';
// The language the content is written in: every translation is checked against it.
export const sourceLang: Lang = 'hi';
export const langs = Object.keys(languages) as Lang[];

type Dict = { [key: string]: string | Dict };
// Only this site's language has its interface text here; the other language's is in the other repo.
const dictionaries = import.meta.glob<Dict>('./{hi,en}.json', { eager: true, import: 'default' });
const dictionary = (lang: Lang): Dict | undefined => dictionaries[`./${lang}.json`];

function lookup(lang: Lang, key: string): string | Dict | undefined {
  let value: string | Dict | undefined = dictionary(lang);
  for (const part of key.split('.')) {
    value = typeof value === 'object' ? value[part] : undefined;
  }
  return value;
}

// Interface text for a key such as "footer.clinicHeading". {name} placeholders are filled from vars.
// A missing key stops the build, so a page never ships with an empty label.
export function t(lang: Lang, key: string, vars: Record<string, string> = {}): string {
  const value = lookup(lang, key);
  if (typeof value !== 'string') {
    throw new Error(`Missing interface text "${key}" in src/i18n/${lang}.json`);
  }
  return value.replace(/\{(\w+)\}/g, (match, name) => vars[name] ?? match);
}

// All interface text of one group (for example "chat"), for React components that get it as props.
export function group(lang: Lang, key: string): Record<string, string> {
  const value = lookup(lang, key);
  if (typeof value !== 'object') {
    throw new Error(`Missing interface text group "${key}" in src/i18n/${lang}.json`);
  }
  return Object.fromEntries(Object.entries(value).filter(([, v]) => typeof v === 'string')) as Record<string, string>;
}

// True when the interface text of a language is approved (Hindi always is).
export function uiApproved(lang: Lang): boolean {
  if (lang === sourceLang) return true;
  const record = dictionary(lang)?._translation;
  return typeof record === 'object' && record.status === 'approved';
}

// URL of a path in a language: on this site with its base path (/kidney/), or on the other language's
// site (https://raghavannaturopathy.in/kidney/). Use pageUrl() from ./pages for links to site pages:
// it knows which pages each site has.
export const siteUrl = (lang: Lang, path: string): string =>
  lang === siteLang ? url(path) : languages[lang].site.replace(/\/$/, '') + path;
