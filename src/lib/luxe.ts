/**
 * Render markdown-style *italic* into <em>...</em> for serif headlines.
 * Keeps CMS strings flat and editorial-friendly.
 */
export function renderLuxe(text?: string): string {
  if (!text) return '';
  // escape basic HTML
  const safe = text.replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!)
  );
  return safe.replace(/\*([^*]+)\*/g, '<em>$1</em>');
}
