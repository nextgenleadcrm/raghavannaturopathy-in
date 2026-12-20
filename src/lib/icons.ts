// Decorative line icons (24x24, stroke) that content files can name with an "icon" field.
// Render inside <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ...> with set:html.
// Shapes follow the Lucide icon set (ISC licence), except the clinical-area icons below, drawn for this site.
export const icons: Record<string, string> = {
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  droplet: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
  activity: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  dna: '<path d="M2 15c6.667-6 13.333 0 20-6"/><path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993"/><path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993"/><path d="m17 6-2.5-2.5"/><path d="m14 8-1-1"/><path d="m7 18 2.5 2.5"/><path d="m3.5 14.5.5.5"/><path d="m20 9 .5.5"/><path d="m6.5 12.5 1 1"/><path d="m16.5 10.5 1 1"/><path d="m10 16 1.5 1.5"/>',
  microscope: '<path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/>',
  flask: '<path d="M9 3h6"/><path d="M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7.5 15h9"/>',
  sprout: '<path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/>',
  clipboard: '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
  hourglass: '<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',
  eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  // Clinical areas on the English Home page (home.json "areas"), one per topic.
  ribbon: '<path d="M15.5 7.5a3.5 3.5 0 1 0-7 0c0 2.4 1.7 4.4 3.6 6.6L16.5 21"/><path d="M15.5 7.5c0 1.8-.9 3.3-2.1 4.8"/><path d="M10.6 15.8 7.5 21"/>',
  kidney: '<path d="M11.5 3C7.9 3 5 6.6 5 12s2.9 9 6.5 9c2.3 0 3.8-1.5 3.8-3.4 0-1.9-1.6-2.9-1.6-5.6s1.6-3.7 1.6-5.6C15.3 4.5 13.8 3 11.5 3Z"/><path d="M9 9c-.8.9-1.2 1.9-1.2 3s.4 2.1 1.2 3"/><path d="M13.7 12H17a2.5 2.5 0 0 1 2.5 2.5V21"/>',
  glucometer: '<rect x="4" y="7" width="11" height="14" rx="2.5"/><rect x="6.5" y="9.5" width="6" height="4" rx="1"/><path d="M8 17.5h3"/><path d="M8.5 7V3.5h2V7"/><path d="M19 3c1.3 1.7 2 2.9 2 4a2 2 0 0 1-4 0c0-1.1.7-2.3 2-4Z"/>',
  gender: '<circle cx="8.5" cy="9" r="4.5"/><path d="M8.5 13.5V21M6 18.5h5"/><circle cx="15" cy="13.5" r="4.5"/><path d="M18.2 10.3 21.5 7M18 7h3.5v3.5"/>',
  joint: '<path d="M10 2v3.7C8.2 6.1 7 7.2 7 8.6 7 9.9 8.3 10.5 10 10.5c.9 0 1.4-.5 2-.5s1.1.5 2 .5c1.7 0 3-.6 3-1.9 0-1.4-1.2-2.5-3-2.9V2"/><path d="M10 22v-3.7c-1.8-.4-3-1.5-3-2.9 0-1.3 1.3-1.9 3-1.9.9 0 1.4.5 2 .5s1.1-.5 2-.5c1.7 0 3 .6 3 1.9 0 1.4-1.2 2.5-3 2.9V22"/><path d="M3 12h1.5M19.5 12H21"/>',
  'heart-pulse': '<path d="M19.5 13.5c1.5-1.5 2.5-3.1 2.5-5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 1.9 1 3.5 2.5 5L12 21Z"/><path d="M3.5 12H8l1.5-2.5 2.5 5 2-3.5 1 1h5.5"/>',
  brain: '<path d="M12 5.5A3 3 0 0 0 6.2 4.6 3 3 0 0 0 4 9.1a3.2 3.2 0 0 0-.6 5.2A3.2 3.2 0 0 0 6.7 19a3 3 0 0 0 5.3.9"/><path d="M8.5 8.5a2.5 2.5 0 0 1 2.5 2.5"/><path d="M6.5 14a2.5 2.5 0 0 1 3 1.5"/><g transform="matrix(-1 0 0 1 24 0)"><path d="M12 5.5A3 3 0 0 0 6.2 4.6 3 3 0 0 0 4 9.1a3.2 3.2 0 0 0-.6 5.2A3.2 3.2 0 0 0 6.7 19a3 3 0 0 0 5.3.9"/><path d="M8.5 8.5a2.5 2.5 0 0 1 2.5 2.5"/><path d="M6.5 14a2.5 2.5 0 0 1 3 1.5"/></g><path d="M12 5.5v14.4"/>',
  stomach: '<path d="M10 2v4.5c2.8 1.2 5.5 2 5.5 4.5 0 3-1.6 5.5-4.5 5.5-2 0-2.8-1-4.5-1H3"/><path d="M3 18.5h3c1 1.5 2.5 2.5 5 2.5 5.5 0 10-4 10-10 0-5.5-4-8-7.5-7V2"/>',
  antibody: '<path d="M12 21v-8.5M12 12.5 6.5 6M12 12.5 17.5 6"/><path d="M8.5 12.1 4.7 7.6M15.5 12.1l3.8-4.5"/>',
  cell: '<circle cx="12" cy="12" r="9"/><circle cx="10.5" cy="10.5" r="3.5"/><path d="M10.5 10.5h.01M16.5 8.5h.01M16 15.5h.01M9.5 17h.01"/>',
  // Disease pages: card icons (subsection "icon" field), the disclaimer card and the FAQ toggle.
  scale: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M7.5 10a6 6 0 0 1 9 0"/><path d="m12 10 1.6-2.2"/>',
  foot: '<path d="M9 21.5c-2.3 0-3.5-1.8-3.5-4 0-2.8 1.4-4.6 1.4-7C6.9 7.6 8.4 6 10.4 6c2.1 0 3.3 1.8 3.3 4.3 0 2.6-1.4 3.8-1.4 6.5 0 2.7-1.2 4.7-3.3 4.7Z"/><path d="M14.5 3.5h.01M17.5 5.5h.01M19.5 8.5h.01M20 12h.01"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
};

// Markup of a named icon; an unknown name gives the target icon, so a typo never breaks the page.
export const icon = (name: string): string => icons[name] ?? icons.target;
