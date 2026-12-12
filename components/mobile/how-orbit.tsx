"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useDesktop } from "@/components/desktop-only";
import { MOBILE_ORBIT_SCROLL, ORBIT_ANGLES, ORBIT_HOLD, ORBIT_STEP, ORBIT_TEXT, orbitSteps } from "@/lib/orbit";

gsap.registerPlugin(ScrollTrigger);

const TEX_RATIO = 1024 / 313; // both moon textures
const DIM_SCALE = 592 / 332; // the dim moon is this much bigger than the awake one (as on desktop)
const RINGS = [
  { k: 1.55, o: 1 },
  { k: 2.4, o: 0.5 },
  { k: 3.3, o: 0.25 },
];

// the four corners, as on desktop: 1 top-left, 2 top-right, 3 bottom-right, 4 bottom-left; the top ones clear the header
const SPOT = [
  "left-5 top-[max(96px,16svh)] text-left",
  "right-5 top-[max(96px,16svh)] text-right",
  "right-5 bottom-[max(48px,12svh)] text-right",
  "left-5 bottom-[max(48px,12svh)] text-left",
] as const;

/**
 * How We Work for phones and tablets, both orientations: the desktop constellation on a full screen that stays locked while you scroll.
 * The dim moon shrinks into the bright one, then the four captions step round (scrolling back rewinds).
 */
export function HowOrbit() {
  const desktop = useDesktop();
  const track = useRef<HTMLDivElement>(null);
  const moon = useRef<HTMLDivElement>(null);
  const dim = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null);
  const bright = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const rings = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const caps = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (desktop) return; // hidden on desktop widths, which have their own stage
    const centre = { xPercent: -50, yPercent: -50 };
    gsap.set([moon.current, glow.current, dot.current], centre);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // no lock: the awake moon with its first caption
      track.current!.style.height = "100svh";
      gsap.set(moon.current, { scale: 1 });
      gsap.set([dim.current], { opacity: 0 });
      gsap.set([shade.current, glow.current, bright.current, rings.current, dot.current, caps.current[0]], { opacity: 1 });
      gsap.set(dot.current, { rotation: ORBIT_ANGLES[0] });
      return;
    }

    // wake: the dim big moon shrinks into place, brightens, the rings and the dot appear, the first caption comes in
    gsap.set(moon.current, { scale: DIM_SCALE });
    const wake = gsap
      .timeline({ defaults: { duration: ORBIT_STEP, ease: "power2.inOut" } })
      .fromTo(moon.current, { scale: DIM_SCALE }, { scale: 1 }, 0)
      .fromTo(shade.current, { opacity: 0 }, { opacity: 1 }, 0)
      .fromTo(dim.current, { opacity: 1 }, { opacity: 0 }, 0)
      .fromTo(glow.current, { opacity: 0 }, { opacity: 1 }, 0)
      .fromTo(bright.current, { opacity: 0 }, { opacity: 1 }, 0)
      .fromTo(rings.current, { opacity: 0 }, { opacity: 1 }, 0)
      .fromTo(dot.current, { opacity: 0, rotation: ORBIT_ANGLES[0] - 120 }, { opacity: 1, rotation: ORBIT_ANGLES[0] }, 0)
      .fromTo(caps.current[0], { opacity: 0 }, { opacity: 1, duration: 1, ease: "power1.inOut" }, ORBIT_STEP - 1);

    const master = gsap.timeline({
      scrollTrigger: { trigger: track.current, start: "top top", end: `+=${MOBILE_ORBIT_SCROLL}`, scrub: 0.35, invalidateOnRefresh: true },
    });
    master.add(wake).add(orbitSteps(strip.current!, dot.current!, caps.current), `>+${ORBIT_HOLD}`);
    return () => {
      master.scrollTrigger?.kill();
      master.kill();
      gsap.set([moon.current, shade.current, glow.current, dot.current, dim.current, bright.current, rings.current, ...caps.current], { clearProps: "all" });
    };
  }, [desktop]);

  const ring = (k: number) => `calc(var(--m) * ${k})`;
  return (
    // the track holds the stage for the lock distance; the stage fills the screen
    <div ref={track} className="relative" style={{ height: `calc(100svh + ${MOBILE_ORBIT_SCROLL}px)`, "--m": "min(62vw, 46svh, 380px)" } as React.CSSProperties} aria-label="How we work">
      <div className="sticky top-0 h-svh overflow-hidden bg-ink">
        {/* the outer rings fade out under the header */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[8svh]" style={{ background: "linear-gradient(to bottom, #0a0a0a 65%, rgba(10,10,10,0) 100%)" }} />

        <div ref={rings} aria-hidden className="pointer-events-none absolute inset-0" style={{ opacity: 0, willChange: "opacity" }}>
          {RINGS.map((r) => (
            <span
              key={r.k}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-[0.5px] border-white"
              style={{ width: ring(r.k), height: ring(r.k), borderColor: `rgba(255,255,255,${r.o})` }}
            />
          ))}
        </div>

        {/* the soft glow behind the moon */}
        <div
          ref={glow}
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 rounded-full"
          style={{
            width: ring(2.2),
            height: ring(2.2),
            opacity: 0,
            willChange: "opacity",
            background: "radial-gradient(circle closest-side, rgba(93,93,93,0.6) 45%, rgba(93,93,93,0.25) 70%, rgba(93,93,93,0) 100%)",
          }}
        />

        {/* the moon: a circle with a texture strip that pans sideways as it "rotates" */}
        <div ref={moon} aria-hidden className="absolute left-1/2 top-1/2 overflow-hidden rounded-full" style={{ width: "var(--m)", height: "var(--m)", willChange: "transform" }}>
          {/* the dark rim sits under the textures, as the old box-shadow did: drawn once, only its opacity moves */}
          <div ref={shade} className="absolute inset-0 rounded-full" style={{ opacity: 0, boxShadow: "inset 0 0 calc(var(--m) * 0.15) calc(var(--m) * 0.009) rgb(24,24,24)" }} />
          <div ref={dim} className="absolute inset-0" style={{ willChange: "opacity" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/moon-dim.png" alt="" decoding="async" className="absolute left-0 top-0 h-full max-w-none rotate-180" style={{ aspectRatio: TEX_RATIO }} />
          </div>
          <div ref={bright} className="absolute inset-0" style={{ opacity: 0, willChange: "opacity" }}>
            <div ref={strip} className="absolute left-0 top-0 flex h-full" style={{ aspectRatio: TEX_RATIO * 3, willChange: "transform" }}>
              {[0, 1, 2].map((i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={i} src="/img/moon-bright.png" alt="" decoding="async" className="block h-full w-1/3 max-w-none rotate-180" />
              ))}
            </div>
            <div className="absolute inset-0" style={{ background: "rgba(10,10,10,0.2)" }} />
          </div>
        </div>

        {/* the dot circling the first ring (a square wrapper turned around the centre) */}
        <div ref={dot} aria-hidden className="pointer-events-none absolute left-1/2 top-1/2" style={{ width: ring(1.55 * 1.0264), height: ring(1.55 * 1.0264), opacity: 0, willChange: "transform" }}>
          <span className="absolute rounded-full bg-white" style={{ left: "51.22%", top: "97.17%", width: "2.84%", height: "2.83%" }} />
        </div>

        {ORBIT_TEXT.map((c, i) => (
          <div
            key={c.word}
            ref={(el) => {
              if (el) caps.current[i] = el;
            }}
            className={`absolute w-[min(420px,calc(100vw-40px))] landscape:w-[calc(50vw-var(--m)/2-36px)] ${SPOT[i]}`}
            style={{ opacity: 0, willChange: "opacity" }}
          >
            <p className="text-[22px] leading-[1.25]">
              <b className="font-bold italic">{c.word}</b>
              {c.rest}
            </p>
            <p className="mt-3 text-[15px] leading-6 text-white/85">
              {c.body[0]}
              <br />
              {c.body[1]}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
