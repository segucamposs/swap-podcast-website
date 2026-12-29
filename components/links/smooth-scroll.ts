const DURATION = 1000; // ms

const ease = (p: number) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);

/**
 * Slow, even scroll. The browser's own "smooth" is quick and different on every
 * phone. Touching, wheeling or pressing a key hands control back at once.
 */
export function smoothScrollTo(target: number) {
  const top = Math.min(target, document.documentElement.scrollHeight - window.innerHeight);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo(0, top);
    return;
  }

  const from = window.scrollY;
  const stop = new AbortController();
  for (const type of ["wheel", "touchstart", "pointerdown", "keydown"]) {
    window.addEventListener(type, () => stop.abort(), { signal: stop.signal, passive: true });
  }

  let start: number | undefined;
  function step(now: number) {
    if (stop.signal.aborted) return;
    start ??= now;
    const progress = Math.min((now - start) / DURATION, 1);
    window.scrollTo({ top: from + (top - from) * ease(progress), behavior: "instant" });
    if (progress < 1) requestAnimationFrame(step);
    else stop.abort();
  }
  requestAnimationFrame(step);
}
