export const tortillaIdleDuration = 4.5;

export function selectTortillaVariant(viewportWidth: number) {
  return viewportWidth >= 1024 ? "desktop" : "mobile";
}

function easeScroll(progress: number) {
  const t = Math.min(1, Math.max(0, progress));
  return t * t * (3 - 2 * t);
}

export function stepTortillaIdle(elapsed: number, progress: number, deltaMs: number) {
  const seconds = Math.min(50, Math.max(0, deltaMs)) / 1_000;
  return Math.min(tortillaIdleDuration, elapsed + seconds * (1 - easeScroll(progress)));
}

export function getTortillaPose(elapsed: number, progress: number) {
  const scroll = easeScroll(progress);
  const idle = Math.min(1, Math.max(0, elapsed / tortillaIdleDuration));
  return {
    yaw: -0.5 + 0.9 * (1 - (1 - idle) ** 2) + 0.38 * scroll,
    zoom: 1 + 0.17 * scroll,
  };
}
