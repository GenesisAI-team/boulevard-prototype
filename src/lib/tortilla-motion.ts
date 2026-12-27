export const tortillaIdleDuration = 4.5;
export const tortillaApproachStart = 0.22;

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

const matchStart = 0.7;

export function getBarraReveal(progress: number) {
  return easeScroll((progress - matchStart) / (1 - matchStart));
}

export function getTortillaPose(elapsed: number, progress: number, matchPortrait = true) {
  const scroll = easeScroll(progress);
  const idle = Math.min(1, Math.max(0, elapsed / tortillaIdleDuration));
  const match = matchPortrait
    ? easeScroll((progress - tortillaApproachStart) / (matchStart - tortillaApproachStart))
    : 0;
  const yaw = -0.5 + 0.9 * (1 - (1 - idle) ** 2) + 0.38 * scroll;
  return {
    yaw: yaw + (0.25 - yaw) * match,
    elevation: 0.96 - 0.59 * match,
    match,
    zoom: 1 + 0.17 * (scroll + (1 - scroll) * match),
  };
}
