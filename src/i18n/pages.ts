// The site's pages, their content files, and which languages each page is published in.
// The same list is in both sites (raghavannaturopathy-com: English, raghavannaturopathy-in: Hindi;
// docs/plan/12-hindi-site-split.md). Keep it the same in both repos.
// Content files: src/content/<lang>/<content>.json, in the site of that language. Hindi is the source.
// A translation is published only when its file says "_translation": { "status": "approved" } and the
// interface text and site text of that language are approved too (docs/plan/06-i18n-plan.md, section 9).
//
// URLs: every page has the same path on both domains. A page that is live in only some languages is
// listed under "onlyIn" in ./site.json (the build reads it too, for the sitemap). This site checks its own
// language's files; for the other language it trusts that list, because those files are in the other repo.
import { langs, siteLang, siteUrl, sourceLang, uiApproved, type Lang } from './index';
import site from './site.json';

const onlyIn = site.onlyIn as Record<string, Lang[] | undefined>;

export type View = 'home' | 'about' | 'contact' | 'privacy' | 'disclaimer' | 'disease';

export interface Page {
  path: string;
  content: string;
  view: View;
}

export const pages: Page[] = [
  { path: '/', content: 'home', view: 'home' },
  { path: '/about/', content: 'pages/about', view: 'about' },
  { path: '/contact/', content: 'pages/contact', view: 'contact' },
  { path: '/privacy-policy/', content: 'pages/privacy', view: 'privacy' },
  { path: '/medical-disclaimer/', content: 'pages/disclaimer', view: 'disclaimer' },
  { path: '/kidney/', content: 'diseases/kidney', view: 'disease' },
  { path: '/diabetes/', content: 'diseases/diabetes', view: 'disease' },
  { path: '/liver/', content: 'diseases/liver', view: 'disease' },
  { path: '/heart-diseases/', content: 'diseases/heart-diseases', view: 'disease' },
  { path: '/autoimmune-diseases/', content: 'diseases/autoimmune-diseases', view: 'disease' },
  { path: '/neurology/', content: 'diseases/neurology', view: 'disease' },
  { path: '/cancer/', content: 'diseases/cancer', view: 'disease' },
  { path: '/sexology/', content: 'diseases/sexology', view: 'disease' },
  { path: '/digestive/', content: 'diseases/digestive', view: 'disease' },
];

// Every content file of this site, read at build time.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const files = import.meta.glob('../content/*/**/*.json', { eager: true, import: 'default' }) as Record<string, any>;

const file = (lang: Lang, key: string) => files[`../content/${lang}/${key}.json`];

// Content of one file, for example getContent('hi', 'diseases/kidney').
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getContent(lang: Lang, key: string): any {
  const data = file(lang, key);
  if (!data) throw new Error(`Missing content file src/content/${lang}/${key}.json`);
  return data;
}

const approved = (lang: Lang, key: string) => file(lang, key)?._translation?.status === 'approved';

// Dev server only: PREVIEW_DRAFTS=true shows draft translations too, so they can be reviewed in the
// browser before approval. A build never publishes drafts.
const previewDrafts = import.meta.env.DEV && process.env.PREVIEW_DRAFTS === 'true';

// True when a content file is published in a language.
export function isPublished(lang: Lang, key: string): boolean {
  if (!file(lang, key)) return false;
  if (lang === sourceLang) return true;
  if (previewDrafts) return Boolean(file(lang, 'settings') && file(lang, key));
  return uiApproved(lang) && approved(lang, 'settings') && approved(lang, key);
}

export const pageAt = (path: string) => pages.find((p) => p.path === path);

// Languages a page is published in (English first): this site's language when its file is published,
// the other language when the page list says so.
export function publishedLangs(path: string): Lang[] {
  const page = pageAt(path);
  if (!page) return [siteLang];
  return langs.filter((lang) =>
    lang === siteLang ? isPublished(lang, page.content) : (onlyIn[path] ?? langs).includes(lang),
  );
}

// True when this site has the page (its file in this site's language is published).
export const onThisSite = (path: string): boolean => publishedLangs(path).includes(siteLang);

// Link to a site page in a language: on this site for its own language, on the other domain for the
// other one. When the page does not exist in that language, it links to the language that has it, so a
// link never goes to a missing page (the English menu's Liver link goes to the Hindi site).
export function pageUrl(lang: Lang, path: string): string {
  const page = pageAt(path);
  if (!page) return siteUrl(lang, path);
  const available = publishedLangs(path);
  const target = available.includes(lang) ? lang : available.includes(siteLang) ? siteLang : (available[0] ?? lang);
  return siteUrl(target, path);
}
