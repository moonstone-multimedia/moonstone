"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CTA_HOVER, CTA_TAP } from "@/lib/cta";
import { bounceReveal } from "@/lib/reveal";
import { u } from "@/lib/lenis";

/** Figma "cta": the grey box opens with "Let's build something." when the pointer enters it. */
gsap.registerPlugin(ScrollTrigger);

export function AboutCta({ top = 2796, href = "/contact", children }: { top?: number; href?: string; children?: React.ReactNode }) {
  const label = children ?? (
    <>
      Let’s <em className="font-medium text-crimson">build</em> something.
    </>
  );
  const box = useRef<HTMLAnchorElement>(null);
  const small = useRef<HTMLAnchorElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const shown = useRef(false);
  const shownSmall = useRef(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set([box.current, small.current], { width: "100%" });
      shown.current = shownSmall.current = true;
      return;
    }
    // phones and tablets have no hover: the box opens when it scrolls into view (or on the first tap)
    const st = ScrollTrigger.create({ trigger: holder.current, start: "top 85%", once: true, onEnter: showSmall });
    return () => st.kill();
  }, []);

  const show = () => {
    if (shown.current) return;
    shown.current = true;
    bounceReveal(box.current!, 105);
  };
  function showSmall() {
    if (shownSmall.current || !small.current) return;
    shownSmall.current = true;
    bounceReveal(small.current, 105);
  }

  return (
    <>
      {/* phone and tablet: the same grey box that opens over the line, with a press (tap) lift instead of the hover */}
      <div ref={holder} data-cta className="relative bg-white px-5 py-10 md:px-10 lg:hidden" onPointerDown={showSmall}>
        <Link ref={small} href={href} className={`relative block h-[190px] overflow-hidden bg-[#eee] text-black md:h-[260px] ${CTA_TAP}`} style={{ width: 0 }}>
          <div className="flex h-full items-center justify-center text-center text-[30px] leading-[36px] md:text-[56px] md:leading-[64px]" style={{ width: "calc(100vw - 40px)" }}>
            <p>{label}</p>
          </div>
        </Link>
      </div>
    <div
      data-cta
      className="absolute max-lg:hidden"
      style={{ left: u(60), top: u(top), width: u(1320), height: u(342.04) }}
      onPointerEnter={show}
      onPointerDown={show}
    >
      <Link ref={box} href={href} className={`absolute left-0 top-0 block h-full overflow-hidden bg-[#eee] text-black ${CTA_HOVER}`} style={{ width: 0 }}>
        <div className="flex h-full items-center justify-center" style={{ width: u(1320), fontSize: u(80) }}>
          <p className="whitespace-nowrap">{label}</p>
        </div>
      </Link>
    </div>
    </>
  );
}
