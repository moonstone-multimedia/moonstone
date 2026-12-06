"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { Cards } from "@/components/cards";
import { CTA_TAP } from "@/lib/cta";
import { unitAt } from "@/lib/lenis";

gsap.registerPlugin(ScrollTrigger);

const HILL_TOP = 250; // design px the hills sit below the scene top, so the CTA box and its dome rest above the mountain
const RIDGE = 593; // design px (below the hills' top) where the mountain ridge cuts the sky: the moon half shows when its centre is here
const SCENE = 900; // design px the scene's width stands for; 1024 high like the desktop hills
const u = (n: number) => `calc(var(--u) * ${n})`;

/** The end of Home for phones and tablets: the three glass cards slide up one by one, then the ball grows into the white dome and "Let's build something." opens. Quick and played once as each part comes into view, with no scroll lock. */
export function MoonMobile() {
  const root = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const ball = useRef<HTMLDivElement>(null);
  const front = useRef<HTMLImageElement>(null);
  const box = useRef<HTMLAnchorElement>(null);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const sc = scene.current!;
    const [b, fr, bx] = [ball.current, front.current, box.current];
    const k = unitAt(sc);
    // the ball starts fully hidden behind the ridge, slides up to half out, waits, then grows from there
    const place = () => gsap.set(ball.current, { xPercent: -50, yPercent: -50, left: "50%", top: (RIDGE + 125 + HILL_TOP) * k, width: 230.675 * k, height: 230.675 * k });
    place();
    // the dome keeps the ball's centre on the ridge and grows until it holds the whole CTA box (it may run past the screen edges, never cut by the scene)
    const dome = () => {
      const w = wrap.current!;
      const cy = (RIDGE - 75 + HILL_TOP) * k; // a little above the ridge: more than half the moon shows
      return { cy, d: 2 * (Math.hypot(w.offsetWidth / 2, cy - w.offsetTop) + 40) };
    };
    const final = () => {
      const { cy, d } = dome();
      gsap.set(ball.current, { top: cy, width: d, height: d, backgroundColor: "#fff", backdropFilter: "none" });
      gsap.set(front.current, { opacity: 1 });
      gsap.set(box.current, { width: "100%" });
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      final();
      return;
    }
    gsap.set(box.current, { width: 0 });
    const cards = gsap.utils.toArray<HTMLElement>(".studio-card", el);
    const triggers: ScrollTrigger[] = [];
    // the glass blur is recomputed every frame while a card moves: off during the slide, back at rest
    const glass = cards.flatMap((c) => [...c.children].filter((g): g is HTMLElement => g.tagName === "ARTICLE" && !!(g as HTMLElement).style.backdropFilter));
    const saved = glass.map((g) => g.style.backdropFilter);
    gsap.set(cards, { y: 110 });
    triggers.push(
      ScrollTrigger.create({
        trigger: el.querySelector("[data-row]"),
        start: "top 88%",
        once: true,
        onEnter: () => {
          glass.forEach((g) => (g.style.backdropFilter = "none"));
          gsap.to(cards, { y: 0, duration: 0.45, stagger: 0.12, ease: "power3.out", onComplete: () => glass.forEach((g, i) => (g.style.backdropFilter = saved[i])) });
        },
      }),
    );
    triggers.push(
      ScrollTrigger.create({
        trigger: sc,
        start: "top 70%",
        once: true,
        onEnter: () => {
          const { cy, d } = dome();
          gsap
            .timeline()
            .to(ball.current, { top: cy, duration: 0.6, ease: "power2.out" }, 0) // half out of the hill, then it waits
            .to(ball.current, { width: d, height: d, backgroundColor: "#fff", backdropFilter: "blur(0px)", duration: 0.9, ease: "power2.inOut" }, 1)
            .to(front.current, { opacity: 1, duration: 0.3 }, 1.4)
            .to(box.current, { width: "105%", duration: 0.35, ease: "power2.out" }, 1.9)
            .to(box.current, { width: "100%", duration: 0.15, ease: "sine.out" });
        },
      }),
    );
    return () => {
      triggers.forEach((t) => t.kill());
      gsap.killTweensOf([...cards, b, fr, bx]);
      gsap.set(cards, { clearProps: "transform" });
    };
  }, []);

  return (
    <section
      ref={root}
      className="relative overflow-hidden"
      style={{ backgroundImage: "linear-gradient(to bottom, #fff 0%, #c0cfd8 12%, #81a0b2 25%, #41708b 42%, #024064 62%, #0c3046 78%, #141611 100%)" }}
    >
      <div data-row className="relative z-10 flex justify-center px-3 pb-0 pt-10" style={{ "--u": "calc((min(100vw, 900px) - 24px) / 1330.1)" } as React.CSSProperties}>
        <Cards fixed />
      </div>

      <div ref={scene} className="relative" style={{ "--u": `calc(min(100vw, 640px) / ${SCENE})`, height: `calc(var(--u) * ${HILL_TOP + 500} + 80px)`, marginTop: -60 } as React.CSSProperties}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/hills-1.jpg" alt="" className="absolute max-w-none" style={{ left: `calc(50% - ${u(770)})`, top: u(HILL_TOP), width: u(1539.849), height: u(1024), maskImage: `linear-gradient(to bottom, transparent 0, #000 ${u(170)})` }} />
        <div
          ref={ball}
          aria-hidden
          className="absolute rounded-full"
          style={{ backgroundColor: "rgba(255,255,255,0.2)", backdropFilter: "blur(2px)", boxShadow: "0 0 0 1.5px rgba(255,255,255,0.85), 0 0 50px 8px rgba(160,205,255,0.5), inset 0 0 50px rgba(255,255,255,0.3)" }}
        />
        <Image src="/img/hills-2.png" alt="" width={1024} height={681} className="absolute max-w-none" style={{ left: `calc(50% - ${u(770)})`, top: u(HILL_TOP), width: u(1539.849), height: u(1024) }} />
        <Image
          ref={front}
          src="/img/hills-2.png"
          alt=""
          width={1024}
          height={681}
          className="absolute max-w-none"
          style={{ left: `calc(50% - ${u(770)})`, top: u(HILL_TOP), width: u(1539.849), height: u(1024), opacity: 0, clipPath: `inset(${u(500)} 0 0 0)` }}
        />
        <div ref={wrap} className="absolute inset-x-5 top-[120px] h-[190px] md:inset-x-10 md:top-[200px] md:h-[260px]">
          <Link ref={box} href="/contact" className={`absolute left-0 top-0 block h-full overflow-hidden bg-[#eee] text-black ${CTA_TAP}`} style={{ width: 0 }}>
            <div className="flex h-full items-center justify-center text-center text-[30px] leading-[36px] md:text-[56px] md:leading-[64px]" style={{ width: "calc(100vw - 40px)" }}>
              <p>
                Let’s <em className="font-medium text-crimson">build</em> something.
              </p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
