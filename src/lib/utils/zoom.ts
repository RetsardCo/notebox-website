export const MIN_ZOOM = 60;
export const MAX_ZOOM = 200;
export const DEFAULT_ZOOM = 100;
export const ZOOM_STEP = 10;

export function clampZoom(zoom: number): number {
  if (!Number.isFinite(zoom)) {
    return DEFAULT_ZOOM;
  }
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.round(zoom)));
}

export function zoomIn(currentZoom: number): number {
  return clampZoom(currentZoom + ZOOM_STEP);
}

export function zoomOut(currentZoom: number): number {
  return clampZoom(currentZoom - ZOOM_STEP);
}

export function resetZoom(): number {
  return DEFAULT_ZOOM;
}
