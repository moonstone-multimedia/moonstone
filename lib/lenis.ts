import type Lenis from "lenis";

let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};
export const getLenis = () => instance;

/** Width from which the 1440 desktop layouts apply; below it the phone/tablet layouts do. */
export const DESKTOP = 1024;

/** Design px (1440 wide comp) -> CSS length. */
export const u = (n: number) => `calc(var(--u) * ${n})`;

/** The hero that is on screen: the desktop and the phone version of a page can both be in the DOM, one hidden. */
export const visibleHero = () => Array.from(document.querySelectorAll("[data-hero]")).find((el) => el.getClientRects().length > 0) ?? null;

/** Current px value of one design px. */
/** Design px to screen px as `el` sees it (its own --u, so a section scaled to fit the phone is measured right). */
export const unitAt = (el: Element) => {
  const probe = document.createElement("div");
  probe.style.cssText = "position:absolute;visibility:hidden;width:calc(var(--u) * 1000)";
  el.appendChild(probe);
  const k = probe.getBoundingClientRect().width / 1000;
  probe.remove();
  return k;
};
export const unit = () => (window.innerWidth >= DESKTOP ? window.innerWidth / 1440 : 1);

/** The splash sets this when it finishes (or is skipped) so intros can start. */
export const READY_EVENT = "moonstone:ready";

export const onReady = (cb: () => void) => {
  if ((window as unknown as { __ready?: boolean }).__ready) {
    cb();
    return () => {};
  }
  window.addEventListener(READY_EVENT, cb, { once: true });
  return () => window.removeEventListener(READY_EVENT, cb);
};

export const markReady = () => {
  (window as unknown as { __ready?: boolean }).__ready = true;
  window.dispatchEvent(new Event(READY_EVENT));
};
