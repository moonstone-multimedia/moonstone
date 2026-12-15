"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { LoopVideo } from "@/components/loop-video";
import type { Ip } from "@/lib/ips";

const GREY = "#878787";
// like the desktop hover (IpSection), driven by --p: 0 = at rest, 1 = tapped. Circle photo -> square, logo grey -> crimson.
const grow = "calc(var(--c) + (var(--sq) - var(--c)) * var(--p))";

/** One IP on the Events & IP page for phones and tablets. Tap it to get the desktop hover: the photo opens into a square and the logo turns crimson; tap again to go back. */
export function IpBlock({ ip, i }: { ip: Ip; i: number }) {
  const root = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);
  const tween = useRef<gsap.core.Tween | null>(null);
  useEffect(() => () => void tween.current?.kill(), []);

  const toggle = () => {
    const p = on ? 0 : 1;
    setOn(!on);
    tween.current?.kill();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) gsap.set(root.current, { "--p": p });
    else tween.current = gsap.to(root.current, { "--p": p, duration: 1.2, ease: "power2.inOut" });
  };

  const [, , lw, lh] = ip.logo;
  const eta = ip.logoFile === "eta";
  return (
    <section
      ref={root}
      onClick={toggle}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), toggle())}
      tabIndex={0}
      aria-label={ip.logoAlt}
      className={`cursor-pointer px-5 py-12 [--c:250px] [--sq:min(calc(100vw-40px),380px)] md:px-10 md:[--c:300px] md:[--sq:420px] ${i % 2 === 0 ? "bg-[#f4f5f4]" : "bg-white"}`}
      style={{ "--p": 0 } as React.CSSProperties}
    >
      <div className={`mx-auto flex max-w-[860px] flex-col items-center gap-6 text-center md:items-center md:gap-12 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
        <div className="relative shrink-0 overflow-hidden" style={{ width: grow, height: grow, borderRadius: "calc(50% * (1 - var(--p)))" }}>
          <LoopVideo name={`ip-${ip.key}`} className="absolute inset-0 size-full object-cover" />
        </div>
        <div className="flex flex-col items-center">
          {eta ? (
            <div role="img" aria-label={ip.logoAlt} className="relative w-[240px]" style={{ aspectRatio: `${lw} / ${lh}` }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/events/eta-dashed.png" alt="" className="absolute inset-0 size-full max-w-none" style={{ opacity: "calc(1 - var(--p))" }} />
              <div className="absolute inset-0 overflow-hidden" style={{ opacity: "var(--p)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/events/eta-solid.png" alt="" className="absolute left-0 w-full max-w-none" style={{ height: "315.96%", top: "-157.69%" }} />
              </div>
            </div>
          ) : (
            <div
              role="img"
              aria-label={ip.logoAlt}
              className="w-[190px] max-w-full"
              style={{
                aspectRatio: `${lw} / ${lh}`,
                backgroundColor: `color-mix(in srgb, #b31e32 calc(var(--p) * 100%), ${GREY})`,
                maskImage: `url(/img/events/${ip.logoFile}-grey.svg)`,
                WebkitMaskImage: `url(/img/events/${ip.logoFile}-grey.svg)`,
                maskSize: "100% 100%",
                WebkitMaskSize: "100% 100%",
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat",
              }}
            />
          )}
          <div className="mt-6 grid gap-5 text-sm font-light leading-6 text-[#4f4f4f] md:text-base">
            {ip.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

