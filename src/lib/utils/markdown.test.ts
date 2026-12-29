import { describe, expect, it } from 'vitest';
import { renderSafeMarkdown } from './markdown';

describe('renderSafeMarkdown', () => {
  it('escapes raw script tags while rendering Markdown checklists and highlights', () => {
    const html = renderSafeMarkdown(
      '# Title\n\n- [ ] First task\n- [x] Done task\n\n<script>alert(1)</script>\n\n==important==',
      'task',
    );
    expect(html).not.toContain('<script>');
    expect(html).toContain('data-checkbox-index="0"');
    expect(html).toContain('data-checkbox-index="1"');
    expect(html).toContain('class="nb-inline-highlight"');
    expect(html).toContain('<mark class="nb-find-match">task</mark>');
  });
});
