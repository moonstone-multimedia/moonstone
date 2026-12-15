"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { AboutCaption } from "@/components/about-caption";
import { LINES_H, LINES_STROKE, LINES_W, LINE_Y, LOGO, LOGO_SHIFT, STRAIGHT } from "@/lib/about-lines";
import { u } from "@/lib/lenis";

gsap.registerPlugin(MorphSVGPlugin);

// Figma group (design px): the text box at y 294, the lines' box 166 below it, the group is 412 tall
const GROUP_H = 412;
const LINES_TOP = 166;
// Figma's Smart Animate stretches the lines' boxes while they change, so for a moment pale crimson bands show behind them:
// one around each line (16 -> 64 tall) and one over the hump area; they fade out within the 0.3 s
const BAND = { from: 0.1, h0: LINES_STROKE, h1: 64, top: { y: -40, h: 146, from: 0.09 } };

/**
 * Figma "About" header: a white screen with the phrases and three crimson lines. The lines start straight and, 0.8 s after it
 * appears, turn into the Moonstone logo line (0.3 s ease-out) and stay. Fills its parent; the white behind it comes from the page.
 */
export function AboutHero() {
  const shift = useRef<SVGGElement>(null);
  const paths = useRef<SVGPathElement[]>([]);
  const bands = useRef<SVGRectElement[]>([]);

  useEffect(() => {
    const to = () => {
      gsap.set(shift.current, { y: -LOGO_SHIFT });
      paths.current.forEach((p, i) => p.setAttribute("d", LOGO[i]));
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return to();
    const tl = gsap.timeline({ delay: 0.8, defaults: { duration: 0.3, ease: "power2.out" } });
    tl.to(shift.current, { y: -LOGO_SHIFT }, 0);
    bands.current.forEach((r, i) => {
      const line = i < LINE_Y.length;
      tl.fromTo(r, { opacity: line ? BAND.from : BAND.top.from }, { opacity: 0, immediateRender: false }, 0);
      if (line) tl.fromTo(r, { attr: { y: LINE_Y[i] - BAND.h0 / 2, height: BAND.h0 } }, { attr: { y: LINE_Y[i] - BAND.h1 / 2, height: BAND.h1 }, immediateRender: false }, 0);
    });
    paths.current.forEach((p, i) => tl.to(p, { morphSVG: { shape: LOGO[i], shapeIndex: 0 } }, 0));
    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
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
            {[...LINE_Y.map((y) => ({ y: y - BAND.h0 / 2, h: BAND.h0 })), { y: BAND.top.y, h: BAND.top.h }].map((r, i) => (
              <rect
                key={i}
                ref={(el) => {
                  if (el) bands.current[i] = el;
                }}
                x={0}
                y={r.y}
                width={LINES_W}
                height={r.h}
                fill="var(--color-crimson)"
                opacity={0}
              />
            ))}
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
