// Turns editor-friendly markers in CMS text into inline markup.
// **x**  -> <strong class="font-bold text-title">x</strong>
// ~~x~~  -> <strong class="text-title">x</strong>
// __x__  -> <strong>x</strong>
// {{x}}  -> <span class="italic text-gray-500">x</span>   (placeholder that the owner still needs to fill in)
// https://… -> a link that opens in a new tab
// Input is escaped first, so only these markers produce HTML.
export function rich(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    // Web addresses become links (a trailing full stop or comma stays outside the link).
    .replace(
      /https?:\/\/[^\s<]*[^\s<.,;:!?)\]]/g,
      (u) => `<a href="${u}" target="_blank" rel="noopener noreferrer" class="break-words font-medium text-navy underline underline-offset-2 hover:text-navy-hover">${u}</a>`,
    )
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-bold text-title">$1</strong>')
    .replace(/~~(.+?)~~/g, '<strong class="text-title">$1</strong>')
    .replace(/__(.+?)__/g, '<strong>$1</strong>')
    .replace(/\{\{(.+?)\}\}/g, '<span class="italic text-gray-500">$1</span>');
}

// The same text without markers, for places that take plain text (search-engine data, meta tags).
export const plain = (s: string): string =>
  s.replace(/\*\*(.+?)\*\*|~~(.+?)~~|__(.+?)__/g, (_, a, b, c) => a ?? b ?? c).replace(/\s+/g, ' ').trim();
