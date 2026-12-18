// Native scrolling only (Lenis removed): the browser owns wheel, keys, scrollbar, touch, anchors and history.
export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// For buttons that jump to a section; plain <a href="#id"> links need nothing (CSS scroll-padding-top).
export function scrollToTarget(el, offset = -76) {
  const y = typeof el === "number" ? el : el.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top: Math.max(0, y), behavior: reducedMotion() ? "auto" : "smooth" });
}

