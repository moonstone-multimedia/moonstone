"use client";

import { useSyncExternalStore } from "react";
import { DESKTOP } from "@/lib/lenis";

const Q = `(min-width: ${DESKTOP}px)`;
const subscribe = (cb: () => void) => {
  const m = matchMedia(Q);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

/** True from the desktop width up. The server renders the desktop tree, CSS hides it below that width. */
export const useDesktop = () => useSyncExternalStore(subscribe, () => matchMedia(Q).matches, () => true);

/**
 * The desktop version of a page section. Below the desktop width it is hidden with CSS and not mounted, so its pins,
 * scroll triggers and listeners do not run on phones and tablets (they have their own layout next to it).
 */
export function DesktopOnly({ children }: { children: React.ReactNode }) {
  const on = useDesktop();
  return <div className="contents max-lg:hidden">{on && children}</div>;
}
