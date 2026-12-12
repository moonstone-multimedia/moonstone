"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** A down arrow at the bottom centre of the first screen: the first scroll pushes it toward you and fades it out. */
export function ScrollHint() {
  const el = useRef<SVGSVGElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bob = calm ? null : gsap.to(el.current, { y: 6, duration: 0.7, ease: "sine.inOut", repeat: -1, yoyo: true });
    const away = gsap.to(el.current, { scale: 3, opacity: 0, ease: "none", scrollTrigger: { start: 0, end: 220, scrub: 0.3, onUpdate: (st) => bob && (st.progress > 0.02 ? bob.pause() : bob.resume()) } });
    return () => {
      bob?.kill();
      away.scrollTrigger?.kill();
      away.kill();
    };
  }, []);

  return (
    <svg ref={el} aria-hidden viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none fixed left-1/2 z-30 size-7 -translate-x-1/2" style={{ bottom: "max(28px, 5svh)" }}>
      <path d="M12 4v15M5 12.5l7 7 7-7" />
    </svg>
  );
}
