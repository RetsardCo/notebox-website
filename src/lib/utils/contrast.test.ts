import { describe, expect, it } from 'vitest';
import { PALETTES } from '$lib/data/notebox';
import {
  contrastRatio,
  ensureAccessibleFgForBg,
  parseHexColor,
  pickAccessibleContrast,
} from './contrast';

const WEBSITE_SHELL_THEMES = [
  { id: 'warm-paper', bg: '#FBF8F3', alt: '#F3EDE3', ink1: '#1D1A17', ink2: '#574F47', ink3: '#685F56', brand: '#9A5C1A', brandOn: '#FFFFFF', brandText: '#8A4F15' },
  { id: 'lavender', bg: '#FAF9FC', alt: '#F2EFF8', ink1: '#1D1A24', ink2: '#524B61', ink3: '#635B73', brand: '#6D28D9', brandOn: '#FFFFFF', brandText: '#5B21B6' },
  { id: 'ocean', bg: '#F7FAFC', alt: '#ECF2F8', ink1: '#0F1E2E', ink2: '#44586E', ink3: '#556A80', brand: '#0071EC', brandOn: '#FFFFFF', brandText: '#0062CE' },
  { id: 'midnight', bg: '#090D12', alt: '#18212D', ink1: '#F5F5F7', ink2: '#A8B5C4', ink3: '#8E9CAD', brand: '#0974DF', brandOn: '#FFFFFF', brandText: '#5AC8FA' },
  { id: 'forest', bg: '#080F0C', alt: '#16261E', ink1: '#F2F7F4', ink2: '#A3C2B2', ink3: '#88A898', brand: '#047857', brandOn: '#FFFFFF', brandText: '#34D399' },
  { id: 'sunset', bg: '#0F0A0C', alt: '#251A1F', ink1: '#FAF3F5', ink2: '#CFAFB8', ink3: '#B4939D', brand: '#C84B0F', brandOn: '#FFFFFF', brandText: '#FB923C' },
];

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

  it('guarantees >= 4.5:1 contrast across all 6 adaptive website shell themes', () => {
    for (const t of WEBSITE_SHELL_THEMES) {
      expect(contrastRatio(t.ink1, t.bg)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(t.ink2, t.bg)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(t.ink3, t.bg)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(t.ink2, t.alt)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(t.brandOn, t.brand)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(t.brandText, t.bg)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(t.brandText, t.alt)).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('picks readable button text for light and dark accent backgrounds', () => {
    expect(pickAccessibleContrast('#38BDF8')).toBe('#090E13');
    expect(pickAccessibleContrast('#6D28D9')).toBe('#FFFFFF');
  });
});
