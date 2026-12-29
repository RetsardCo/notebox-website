import { describe, expect, it } from 'vitest';
import { PALETTES } from '$lib/data/notebox';
import {
  contrastRatio,
  ensureAccessibleFgForBg,
  parseHexColor,
  pickAccessibleContrast,
} from './contrast';

describe('contrast utilities', () => {
  it('normalizes 3-digit and 6-digit hex colors and rejects invalid values', () => {
    expect(parseHexColor('#abc')).toBe('#AABBCC');
    expect(parseHexColor('8a4ef5')).toBe('#8A4EF5');
    expect(parseHexColor('not-a-hex')).toBeNull();
  });

  it('guarantees >= 4.5:1 text contrast across all 6 Notebox palettes', () => {
    for (const palette of PALETTES) {
      const ratio = contrastRatio(palette.text, palette.bg);
      expect(ratio).toBeGreaterThanOrEqual(4.5);

      const safeAccentText = ensureAccessibleFgForBg(palette.accent, palette.bg, 4.5);
      expect(contrastRatio(safeAccentText, palette.bg)).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('picks readable button text for light and dark accent backgrounds', () => {
    expect(pickAccessibleContrast('#38BDF8')).toBe('#090E13');
    expect(pickAccessibleContrast('#6D28D9')).toBe('#FFFFFF');
  });
});
