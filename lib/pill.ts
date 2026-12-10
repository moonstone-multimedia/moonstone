import gsap from "gsap";

const reasons = new Set<string>();

/** The fixed "Let's work together" pill ([data-pill]) is hidden for several reasons at once (the home hero, a CTA box, the moon lock): it shows only when none applies. */
export function hidePill(reason: string, hide: boolean) {
  if (hide) reasons.add(reason);
  else reasons.delete(reason);
  gsap.to("[data-pill]", { autoAlpha: reasons.size ? 0 : 1, duration: 0.3, overwrite: "auto" });
}

/** A page is going away: forget its reasons and put the pill back. */
export function resetPill() {
  reasons.clear();
  gsap.set("[data-pill]", { clearProps: "opacity,visibility" });
}
