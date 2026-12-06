"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { POINTS } from "@/lib/how-points";

gsap.registerPlugin(ScrollTrigger);

/** The four points down a line: the line (black with a crimson outline) fills crimson as you scroll and each number lights up when the bar reaches it (as on desktop). */
export function HowPoints() {
  const root = useRef<HTMLElement>(null);
  const fill = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const nodes = gsap.utils.toArray<HTMLElement>("[data-node]", el);
    const light = (n: HTMLElement, on: boolean) => gsap.to(n, { backgroundColor: on ? "#b31e32" : "#0a0a0a", duration: 0.3 });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(fill.current, { clipPath: "inset(0 0 0% 0)" });
      nodes.forEach((n) => light(n, true));
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        fill.current,
        { clipPath: "inset(0 0 100% 0)" },
        { clipPath: "inset(0 0 0% 0)", ease: "none", scrollTrigger: { trigger: fill.current, start: "top 60%", end: "bottom 60%", scrub: true } },
      );
      nodes.forEach((n) => ScrollTrigger.create({ trigger: n, start: "center 60%", onToggle: (s) => light(n, s.isActive || s.progress === 1) }));
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-label="How we work, in detail" className="relative mx-auto max-w-[640px] px-5 pb-16 md:px-10">
      <div aria-hidden className="absolute bottom-16 left-[42px] top-6 w-1 rounded-full border border-crimson/70 bg-ink md:left-[62px]" />
      <div ref={fill} aria-hidden className="absolute bottom-16 left-[43px] top-6 w-0.5 bg-crimson md:left-[63px]" style={{ clipPath: "inset(0 0 100% 0)" }} />
      <ol className="space-y-10">
        {POINTS.map((p, i) => (
          <li key={p.title} className="relative pl-[58px]">
            <span data-node aria-hidden className="absolute left-0 top-0 flex size-12 items-center justify-center rounded-full border-2 border-crimson bg-ink text-base">
              0{i + 1}
            </span>
            <h2 className="text-[26px] font-light leading-8">{p.title}</h2>
            <p className="mt-3 text-base font-medium leading-6">{p.tag}</p>
            {p.body.map((t) => (
              <p key={t} className="mt-3 text-[15px] font-light leading-6 text-white/75">
                {t}
              </p>
            ))}
          </li>
        ))}
      </ol>
    </section>
  );
}
