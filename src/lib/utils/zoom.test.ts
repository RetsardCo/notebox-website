import { describe, expect, it } from 'vitest';
import { clampZoom, DEFAULT_ZOOM, MAX_ZOOM, MIN_ZOOM, resetZoom, zoomIn, zoomOut } from './zoom';

describe('zoom utilities', () => {
  it('clamps out-of-range and non-finite values safely', () => {
    expect(clampZoom(10)).toBe(MIN_ZOOM);
    expect(clampZoom(400)).toBe(MAX_ZOOM);
    expect(clampZoom(Number.NaN)).toBe(DEFAULT_ZOOM);
  });

  it('steps zoom in, out, and resets cleanly', () => {
    expect(zoomIn(100)).toBe(110);
    expect(zoomIn(MAX_ZOOM)).toBe(MAX_ZOOM);
    expect(zoomOut(100)).toBe(90);
    expect(zoomOut(MIN_ZOOM)).toBe(MIN_ZOOM);
    expect(resetZoom()).toBe(100);
  });
});
