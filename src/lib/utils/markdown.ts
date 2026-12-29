import { marked } from 'marked';

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderSafeMarkdown(markdown: string, highlightQuery = ''): string {
  // Escape raw HTML tags in markdown input while preserving Markdown syntax
  // (blockquotes `>` at line start stay intact so `> quote` still renders)
  const safeInput = markdown.replace(/<(?!\s)/g, '&lt;');

  const renderer = new marked.Renderer();
  let checkboxIndex = 0;

  renderer.checkbox = ({ checked }) => {
    const idx = checkboxIndex++;
    const checkedAttr = checked ? 'checked' : '';
    return `<input type="checkbox" class="nb-task-checkbox" data-checkbox-index="${idx}" ${checkedAttr} aria-label="Toggle checklist item ${idx + 1}" />`;
  };

  renderer.link = ({ href, title, text }) => {
    const safeHref = href && /^https?:\/\//i.test(href) ? escapeHtml(href) : '#';
    const titleAttr = title ? ` title="${escapeHtml(title)}"` : '';
    return `<a href="${safeHref}" target="_blank" rel="noopener noreferrer"${titleAttr}>${text}</a>`;
  };

  let html = marked.parse(safeInput, {
    gfm: true,
    breaks: true,
    renderer,
  }) as string;

  // Support ==highlight== syntax cleanly
  html = html.replace(/==([^=\n]+)==/g, '<mark class="nb-inline-highlight">$1</mark>');

  const q = highlightQuery.trim();
  if (q.length > 0) {
    const escapedQuery = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escapedQuery})`, 'gi');
    // Only highlight inside text nodes (between > and <)
    html = html.replace(/>([^<]+)</g, (full, textNode: string) => {
      return `>${textNode.replace(regex, '<mark class="nb-find-match">$1</mark>')}<`;
    });
  }

  return html;
}
