"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DESKTOP, getLenis, u, unit } from "@/lib/lenis";
import { PROGRESS_H } from "@/lib/orbit";
import { POINTS } from "@/lib/how-points";

gsap.registerPlugin(ScrollTrigger);

const FIRST = 190; // design y of the first node
const GAP = 450; // between nodes
const LINE_TOP = 100;
const LINE_H = FIRST + GAP * 3 + 100 - LINE_TOP;

/** After the moon: a crimson progress bar down the centre fills as you scroll; the four points sit left and right of it, zig-zag. */
export function HowProgress() {
  const root = useRef<HTMLElement>(null);
  const fill = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const nodes = gsap.utils.toArray<HTMLElement>("[data-node]", el);
    const rows = gsap.utils.toArray<HTMLElement>("[data-row]", el);
    const light = (i: number, on: boolean) => gsap.to(nodes[i], { backgroundColor: on ? "#b31e32" : "#0a0a0a", duration: 0.3 });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(fill.current, { scaleY: 1 });
      nodes.forEach((_, i) => light(i, true));
      return;
    }
    // Easy scroll: one wheel gesture glides to the next point (four to finish), one the other way goes back; past the ends normal scrolling resumes.
    let holding = false; // a step is gliding (or its trackpad inertia is still arriving): swallow the wheel
    let lastWheel = 0;
    const onWheel = (e: WheelEvent) => {
      const lenis = getLenis();
      const now = performance.now();
      const fresh = now - lastWheel > 100; // trackpad inertia keeps one gesture going
      lastWheel = now;
      if (!lenis || window.innerWidth < DESKTOP || Math.abs(e.deltaY) < 2 || e.ctrlKey) return;
      if (holding && !fresh) {
        e.stopImmediatePropagation();
        e.preventDefault();
        return;
      }
      holding = false;
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const at = nodes.map((_, i) => top + (FIRST + GAP * i) * unit() - 0.6 * vh + 4);
      const y = window.scrollY;
      const down = e.deltaY > 0;
      const to = down ? at.find((t) => t > y + 8) : [...at].reverse().find((t) => t < y - 8);
      if (to === undefined || Math.abs(to - y) > vh) return; // before the first point, after the last, or not at this section yet
      e.stopImmediatePropagation();
      e.preventDefault();
      holding = true;
      lenis.scrollTo(to, { duration: 0.9, lock: true, force: true });
    };
    window.addEventListener("wheel", onWheel, { capture: true, passive: false });
    const lit = nodes.map(() => false);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        fill.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: () => `top+=${LINE_TOP * unit()} 60%`,
            end: () => `top+=${(LINE_TOP + LINE_H) * unit()} 60%`,
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              nodes.forEach((_, i) => {
                const on = self.progress >= (FIRST + GAP * i - LINE_TOP) / LINE_H - 0.001;
                if (on !== lit[i]) light(i, (lit[i] = on));
              });
            },
          },
        },
      );
      rows.forEach((r, i) =>
        gsap.from(r, {
          opacity: 0,
          x: (i % 2 ? 1 : -1) * 60 * unit(),
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: r, start: "top 80%", once: true },
        }),
      );
    }, el);
    return () => {
      window.removeEventListener("wheel", onWheel, { capture: true });
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} aria-label="How we work, in detail" className="relative bg-ink text-white" style={{ height: u(PROGRESS_H) }}>
      <div aria-hidden className="absolute bg-grid" style={{ left: u(719), top: u(LINE_TOP), width: u(2), height: u(LINE_H) }} />
      <div ref={fill} aria-hidden className="absolute origin-top bg-crimson" style={{ left: u(719), top: u(LINE_TOP), width: u(2), height: u(LINE_H), transform: "scaleY(0)" }} />

      <ol>
        {POINTS.map((p, i) => {
          const left = i % 2 === 0;
          const y = FIRST + GAP * i;
          return (
            <li key={p.title}>
              <span
                data-node
                aria-hidden
                className="absolute flex items-center justify-center rounded-full border-2 border-crimson bg-ink"
                style={{ left: u(720 - 24), top: u(y - 24), width: u(48), height: u(48), fontSize: u(16) }}
              >
                0{i + 1}
              </span>
              <div
                data-row
                className="absolute"
                style={{ top: u(y - 24), width: u(540), [left ? "right" : "left"]: u(left ? 1440 - 660 : 780), textAlign: left ? "right" : "left" }}
              >
                <h2 style={{ fontSize: u(36), lineHeight: u(44), fontWeight: 300 }}>{p.title}</h2>
                <p className="font-medium" style={{ marginTop: u(16), fontSize: u(20), lineHeight: u(28) }}>
                  {p.tag}
                </p>
                {p.body.map((t) => (
                  <p key={t} className="text-white/75" style={{ marginTop: u(16), fontSize: u(17), lineHeight: u(26) }}>
                    {t}
                  </p>
                ))}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
