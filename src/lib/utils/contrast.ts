export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

export const ACCENT_PRESETS: readonly string[] = [
  '#8A4EF5',
  '#38BDF8',
  '#10B981',
  '#F97316',
  '#C48137',
  '#0284C7',
  '#EC4899',
  '#14B8A6',
] as const;

export function parseHexColor(input: string): string | null {
  if (typeof input !== 'string') return null;
  let cleaned = input.trim();
  if (cleaned.startsWith('#')) {
    cleaned = cleaned.slice(1);
  }
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    const [r, g, b] = cleaned;
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return `#${cleaned.toUpperCase()}`;
  }
  return null;
}

export function hexToRgb(hex: string): RgbColor | null {
  const norm = parseHexColor(hex);
  if (!norm) return null;
  return {
    r: parseInt(norm.slice(1, 3), 16),
    g: parseInt(norm.slice(3, 5), 16),
    b: parseInt(norm.slice(5, 7), 16),
  };
}

export function mixHex(hexA: string, hexB: string, weightB: number): string {
  const a = hexToRgb(hexA) ?? { r: 0, g: 0, b: 0 };
  const b = hexToRgb(hexB) ?? { r: 255, g: 255, b: 255 };
  const t = Math.max(0, Math.min(1, weightB));
  const toHex = (n: number) => Math.round(n).toString(16).padStart(2, '0').toUpperCase();
  return `#${toHex(a.r + (b.r - a.r) * t)}${toHex(a.g + (b.g - a.g) * t)}${toHex(a.b + (b.b - a.b) * t)}`;
}

export function hexToRgba(hex: string, alpha: number): string {
  const rgb = hexToRgb(hex) ?? { r: 0, g: 0, b: 0 };
  const a = Math.max(0, Math.min(1, alpha));
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${Number(a.toFixed(3))})`;
}

export function relativeLuminance(hex: string): number {
  const rgb = hexToRgb(hex) ?? { r: 0, g: 0, b: 0 };
  const linear = [rgb.r, rgb.g, rgb.b].map((channel) => {
    const s = channel / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

export function contrastRatio(fgHex: string, bgHex: string): number {
  const l1 = relativeLuminance(fgHex);
  const l2 = relativeLuminance(bgHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function pickAccessibleContrast(bgHex: string): '#FFFFFF' | '#090E13' {
  return contrastRatio('#FFFFFF', bgHex) >= contrastRatio('#090E13', bgHex)
    ? '#FFFFFF'
    : '#090E13';
}

export function ensureAccessibleFgForBg(
  preferredHex: string,
  bgHex: string,
  minRatio = 4.5,
): string {
  if (contrastRatio(preferredHex, bgHex) >= minRatio) {
    return preferredHex;
  }
  const bgLum = relativeLuminance(bgHex);
  const targetAnchor = bgLum > 0.35 ? '#090E13' : '#FFFFFF';
  for (let step = 1; step <= 16; step++) {
    const candidate = mixHex(preferredHex, targetAnchor, step / 16);
    if (contrastRatio(candidate, bgHex) >= minRatio) {
      return candidate;
    }
  }
  return pickAccessibleContrast(bgHex);
}
