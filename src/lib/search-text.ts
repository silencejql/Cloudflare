/**
 * Helpers that turn Markdown source into plain text for the search index.
 * Runs at build time only.
 */

const FRONTMATTER = /^---[\s\S]*?---\s*/;

/** Strip Markdown syntax down to readable prose. */
export function markdownToText(markdown: string): string {
  return (markdown || '')
    .replace(FRONTMATTER, '')
    // fenced code blocks: keep the code text, drop the fence lines
    .replace(/```[^\n]*\n?/g, '\n')
    .replace(/~~~[^\n]*\n?/g, '\n')
    // images -> their alt text
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    // links -> their label
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    // reference-style links
    .replace(/\[([^\]]*)\]\[[^\]]*\]/g, '$1')
    // raw HTML tags
    .replace(/<\/?[a-zA-Z][^>]*>/g, ' ')
    // html comments
    .replace(/<!--[\s\S]*?-->/g, ' ')
    // setext/atx heading markers, blockquotes, list bullets
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/^\s{0,3}>\s?/gm, '')
    .replace(/^\s{0,3}([-*+]|\d+\.)\s+/gm, '')
    // table pipes and rules
    .replace(/^\s*\|?[\s:|-]{4,}\|?\s*$/gm, ' ')
    .replace(/\|/g, ' ')
    // emphasis and inline code markers
    .replace(/[*_~`]{1,3}/g, '')
    // html entities left over from the source
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    // collapse whitespace
    .replace(/[ \t\u00a0]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/** Keep the index small: cut on a sentence-ish boundary near `max` chars. */
export function clip(text: string, max = 6000): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const stop = Math.max(cut.lastIndexOf('\n\n'), cut.lastIndexOf('。'), cut.lastIndexOf('. '));
  return stop > max * 0.6 ? cut.slice(0, stop + 1) : cut;
}
