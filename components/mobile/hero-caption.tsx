"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { onReady } from "@/lib/lenis";
import { bounceErase, bounceReveal } from "@/lib/reveal";

/** The two hero captions of the home page for phones and tablets: "culture in motion", then "ideas in action", each swept in from the left. */
export function HeroCaption() {
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const first = a.current!;
    const second = b.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(first, { width: "100%" });
      return;
    }
    gsap.set([first, second], { width: 0 });
    let tl: gsap.core.Timeline | undefined;
    const off = onReady(() => {
      tl = gsap.timeline({ delay: 0.3 }).add(bounceReveal(first)).add(bounceErase(first), "+=1.6").add(bounceReveal(second), "+=0.25");
    });
    return () => {
      off();
      tl?.kill();
    };
  }, []);

  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2 h-[60px] w-0 text-[32px] leading-[60px] md:h-[84px] md:text-[48px] md:leading-[84px]">
      {(
        [
          [a, "culture in motion"],
          [b, "ideas in action"],
        ] as const
      ).map(([ref, text]) => (
        <div key={text} className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap px-5 md:px-7">
          <span className="invisible block">{text}</span>
          <div ref={ref} className="absolute left-0 top-0 flex h-full items-center overflow-hidden bg-white text-black">
            <span className="px-5 md:px-7">{text}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
