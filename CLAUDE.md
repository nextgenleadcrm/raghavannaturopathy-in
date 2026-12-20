# Raghavan Naturopathy site: notes for Claude Code

Static Astro site for Raghavan Naturopathy, a naturopathy clinic in Patna, Bihar. It replaces the WordPress site at raghavannaturopathy.com, which is hosted on Hostinger. This repo is the **Hindi site** (raghavannaturopathy.in), for Hindi readers. The English site is its own repo and domain, `../raghavannaturopathy-com` (raghavannaturopathy.com), with the same code and folder structure (`docs/plan/12-hindi-site-split.md`). `src/i18n/site.json` says which language a repo builds (`"lang": "hi"` here) and holds both domains. Content is in Hindi (Devanagari); the menu labels are still English. Hindi is the source language: the English site translates these files, so a change here makes its translation out of date (its build warns).

## Stack
- Astro 7 (static output) with `@astrojs/react` for interactive parts.
- Tailwind CSS v4 via `@tailwindcss/vite`. Brand tokens are in `src/styles/global.css`.
- Fonts (Brand Guideline 2025): Roboto (body), Archivo (headlines), Noto Sans Devanagari for Hindi, which neither brand font covers.
- Node `>=22.23.4`.

## Commands
- Dev server: `astro dev --background` (see `AGENTS.md`). Stop it with `astro dev stop`. The dev server runs on port 4323 (the English site on 4321).
- Build: `npx astro build`. This is the check to run before reporting a change as done. It runs the language check first and stops on its errors.
- Language check alone: `npm run check:i18n` (`scripts/check-i18n.mjs`). Hindi is the source, so here it has nothing to compare; the English repo runs the comparison against these files.
- CMS check: `python scripts/check-cms.py` (needs PyYAML). It compares `public/cms/config.yml` with every content file in both directions. Run it after changing a content file's fields or the CMS config. It is not part of the build.

## Layout
- `src/pages/`: the pages at their main URLs. Home (`index.astro`), About, Contact, Privacy Policy, Medical Disclaimer, and the disease pages. Each is a thin file that renders a view in `siteLang`. Liver is live only in Hindi (`onlyIn` in `site.json`); the English site redirects its `/liver/` here. `[...elsewhere].astro` redirects any page listed under `onlyIn` for the other language only (none on this site today).
- `src/views/`: the page bodies, shared by all languages (`HomeView`, `AboutView`, `ContactView`, `PrivacyView`, `DisclaimerView`, `DiseaseView`). `src/lib/liver.ts` turns the Liver content into the shared disease page.
- `src/content/hi/`: the Hindi page text (`home.json`, `pages/*.json`, `diseases/*.json`, `settings.json` for address, footer and booking text). Each file starts with `meta` (page title and description). `src/content/settings.json` holds the phone numbers and WhatsApp link; the English repo has a copy: change both.
- `src/i18n/`: `site.json` (this site's language, both domains, pages live in one language only), interface text (`hi.json`), `t()` and the language list (`index.ts`), and the page list with publishing rules and `pageUrl()` (`pages.ts`). Everything here but `site.json` and the language file is the same in both repos.
- `src/components/`: `Header.astro` (sticky header with the Diseases dropdown and mobile menu; a small inline script, no React; it gets a `languages` prop but shows no language link at present), `Footer.astro`, `ImagePlaceholder.astro`, and the disease page parts. Components take `lang` as a prop.
- `src/config/site.ts`: shared values. Phone numbers, WhatsApp URL, navigation (as text keys), footer links and social links.
- `public/images/`: self-hosted images (WebP, max 1600 px) and `logo.png`.
- `docs/plan/12-hindi-site-split.md`: how the two sites are split, and the owner steps to put this one live. The other plans are in the English repo's `docs/plan/`.
- `docs/plan/`: the migration plan. Git-ignored, not published.
- `dist/`, `node_modules/`, `.astro/`: build output and dependencies, git-ignored.

## Brand and content
- Colours (Brand Guideline 2025, `ref/Raghavan Brand Guideline.md`): Blue `#2E3192` (token `navy`; hover `#3A3DA3`), Green `#76C04E` (`brand-green`), Grey `#999999`, Black `#231F20` (`title`), tints `sky` `#DDDFF1` and `mist` `#F2F3F7`. The guide prints Blue as `#0000FF`, but its CMYK value is 100/100/0/0, which is `#2E3192` on screen (confirmed for the site on 2026-12-17). Use the tokens in `src/styles/global.css`, not new hex values. Dark text on Green. Max content width 1180px.
- Phone: Patna 9231421482, 9231421483, 9231421484; Purnia 9231421476, 9231421477, 9231421478. Set once in `src/content/settings.json` (`patnaPhones`, `purniaPhones`), read through `clinicPhones` in `src/config/site.ts`, and shown by `PhoneList.astro` in the footer and on the Contact page.
- Clinic: Patna (Vedant Hospital, Anisabad). Purnia is unconfirmed.
- Keep these URLs (trailing slashes): `/`, `/about/`, `/contact/`, `/kidney/`, `/diabetes/`, `/liver/`, `/heart-diseases/`, `/autoimmune-diseases/`, `/neurology/`, `/cancer/`, `/privacy-policy/`, `/medical-disclaimer/`.

## Rules
- **Images:** do not hotlink third-party images (gstatic, Wikimedia, abmgood, Unsplash). Download the file, self-host it in `public/images/`, and get the user's permission before downloading. Use `ImagePlaceholder` for images still missing, and flag them in `docs/plan/01-migration-plan.md`.
- **Medical content:** no diagnoses, no treatment promises, and no advice to stop medical treatment. Remove or reword unsupported claims. Items under "Remove unsupported claims" in `docs/plan/01-migration-plan.md` are still open.
- **Chat (planned):** must reply in Hindi and English, point emergencies to a doctor or hospital, and show a consent note before collecting contact details.
- **Secrets:** keep webhook URLs and API keys in environment variables, never in code or in the repo.
- **Owner-only decisions:** logo file, phone number, team names, Purnia status, final menu (Blog or not), clinic hours, real photos. Do not invent these. See "Owner inputs" in `docs/plan/01-migration-plan.md`.
- **Personal details:** do not put the user's email or other personal details in external requests.
- **Languages:** no visible text in components or views. Page text goes in `src/content/<lang>/`, interface text in `src/i18n/<lang>.json`, read with `t(lang, 'key')`; a missing key stops the build. Add a new key to `hi.json` here and to `en.json` in the English repo together. Internal links use `pageUrl(lang, path)`: a link in this site's language stays here, a link in English goes to the English site. English text starts as `"_translation": { "status": "draft" }`; only a person who has reviewed it sets `"approved"`, and the medical-content rule applies to translations too. After a translation is checked against the current Hindi file, set its `sourceHash` to the value `npm run check:i18n` prints. A file written for its language instead of translated (the English About page) has `"origin": "own"` and skips the Hindi comparison. To view drafts, run the dev server with `PREVIEW_DRAFTS=true`.

## Git
- Repo: not created yet (suggested `nextgenleadcrm/raghavannaturopathy-in`, branch `main`; see `docs/plan/12-hindi-site-split.md`, section 6). Not a git repository yet.
- Commit messages end with `hello@knowvasystems.com`.
- Commit or push only when the user asks.
- **Shared code:** components, views, layout, styles, `src/i18n/index.ts`, `pages.ts`, `src/lib/`, scripts and images are the same in `../raghavannaturopathy-com`. A change to them belongs in both repos.
