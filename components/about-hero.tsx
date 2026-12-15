"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { AboutCaption } from "@/components/about-caption";
import { LINES_H, LINES_STROKE, LINES_W, LOGO, LOGO_SHIFT, STRAIGHT } from "@/lib/about-lines";
import { onReady, u } from "@/lib/lenis";

gsap.registerPlugin(MorphSVGPlugin);

const COLS = 14;
const ROWS = 11;
// Figma group (design px): the text box at y 294, the lines' box 166 below it, the group is 412 tall
const GROUP_H = 412;
const LINES_TOP = 166;

/**
 * Figma "About" header: a white screen with the phrases and three crimson lines. The lines start straight and, 0.8 s after the page
 * is ready, turn into the Moonstone logo line (0.3 s ease-out) and stay. A faint grid lights up under the mouse. Fills its parent.
 */
export function AboutHero() {
  const grid = useRef<HTMLDivElement>(null);
  const lit = useRef<Element | null>(null);
  const shift = useRef<SVGGElement>(null);
  const paths = useRef<SVGPathElement[]>([]);

  useEffect(() => {
    const to = () => {
      gsap.set(shift.current, { y: -LOGO_SHIFT });
      paths.current.forEach((p, i) => p.setAttribute("d", LOGO[i]));
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return to();
    let tl: gsap.core.Timeline | undefined;
    const off = onReady(() => {
      tl = gsap.timeline({ delay: 0.8, defaults: { duration: 0.3, ease: "power2.out" } });
      tl.to(shift.current, { y: -LOGO_SHIFT }, 0);
      paths.current.forEach((p, i) => tl!.to(p, { morphSVG: { shape: LOGO[i], shapeIndex: 0 } }, 0));
    });
    return () => {
      off();
      tl?.kill();
    };
  }, []);

  // one handler on the hero, so a square lights up even under the text (same as the footer grid)
  const light = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const col = Math.floor(((e.clientX - r.left) / r.width) * COLS);
    const row = Math.floor(((e.clientY - r.top) / r.height) * ROWS);
    const next = row >= 0 && row < ROWS && col >= 0 && col < COLS ? grid.current!.children[row * COLS + col] : null;
    if (next === lit.current) return;
    lit.current?.removeAttribute("data-lit");
    next?.setAttribute("data-lit", "");
    lit.current = next;
  };
  const unlight = () => {
    lit.current?.removeAttribute("data-lit");
    lit.current = null;
  };

  return (
    <div className="absolute inset-0 overflow-hidden bg-white" onPointerMove={light} onPointerLeave={unlight}>
      <div
        ref={grid}
        aria-hidden
        className="absolute inset-0 grid pointer-coarse:hidden"
        style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)`, gridTemplateRows: `repeat(${ROWS}, 1fr)` }}
      >
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <div key={i} className="transition-colors duration-[1200ms] data-[lit]:bg-crimson/12 data-[lit]:duration-100" />
        ))}
      </div>

      {/* the phrases above the lines, as one group centred on the screen */}
      <div className="pointer-events-none absolute inset-x-0 top-[50svh] -translate-y-1/2" style={{ height: u(GROUP_H) }}>
        <AboutCaption />
        <svg
          aria-hidden
          viewBox={`0 0 ${LINES_W} ${LINES_H}`}
          fill="none"
          className="absolute left-1/2 -translate-x-1/2 overflow-visible"
          style={{ top: u(LINES_TOP), width: u(LINES_W), height: u(LINES_H) }}
        >
          <g ref={shift}>
            {STRAIGHT.map((d, i) => (
              <path
                key={i}
                ref={(el) => {
                  if (el) paths.current[i] = el;
                }}
                d={d}
                stroke="var(--color-crimson)"
                strokeWidth={LINES_STROKE}
              />
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}
