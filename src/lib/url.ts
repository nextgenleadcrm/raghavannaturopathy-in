// Adds the site's base path (for example /raghavannaturopathy on GitHub Pages) to
// root-relative links and image paths. Use this for every internal href or src.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const url = (path: string): string =>
  path.startsWith('/') ? base + path : path;
