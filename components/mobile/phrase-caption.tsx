"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const PHRASES: [string, string?][] = [
  ["Built on music."],
  ["Driven by culture."],
  ["Open to ", "possibility."], // the last word is italic crimson
];

/** About header for phones and tablets: the three phrases of the desktop caption, one after the other over the photo. */
export function PhraseCaption() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = gsap.utils.toArray<HTMLElement>("[data-phrase]", root.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(els[0], { autoAlpha: 1 });
      return;
    }
    gsap.set(els, { autoAlpha: 0 });
    const tl = gsap.timeline({ repeat: -1, delay: 0.4 });
    els.forEach((el) => tl.fromTo(el, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out" }).to(el, { autoAlpha: 0, y: -14, duration: 0.5, ease: "power2.in" }, "+=1.8"));
    return () => void tl.kill();
  }, []);

  return (
    <div ref={root} className="absolute inset-x-5 top-1/2 h-14 -translate-y-1/2 text-center text-[40px] leading-[56px] text-white md:inset-x-10 md:h-20 md:text-[60px] md:leading-[80px]">
      {PHRASES.map(([a, b]) => (
        <p key={a} data-phrase className="absolute inset-x-0 bottom-0 whitespace-nowrap">
          {a}
          {b && <em className="font-medium text-crimson">{b}</em>}
        </p>
      ))}
    </div>
  );
}
