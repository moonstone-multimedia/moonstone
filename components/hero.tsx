"use client";

import { LoopVideo } from "@/components/loop-video";
import { useEffect, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import gsap from "gsap";
import { onReady, u, unit } from "@/lib/lenis";
import { bounceErase, bounceReveal as reveal } from "@/lib/reveal";

// Figma: the photo is masked to a 43x42 pill sitting on the "o" dot of the wordmark.
const DOT = { x: 962.99, y: 503.48, w: 43.2, h: 42.22 };
const FULL = { w: 3400, h: 3400 * (DOT.h / DOT.w) };

const MOUSE_Q = "(hover: hover) and (pointer: fine)";
const hasMouse = () => matchMedia(MOUSE_Q).matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;
const subscribeMouse = (cb: () => void) => {
  const q = matchMedia(MOUSE_Q);
  q.addEventListener("change", cb);
  return () => q.removeEventListener("change", cb);
};

export function Hero() {
  const photo = useRef<HTMLDivElement>(null);
  const box1 = useRef<HTMLDivElement>(null);
  const box2 = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const plate = useRef<HTMLDivElement>(null);
  // once the card has been a ball over the navbar, the intro captions jump to their end ("ideas in action"); `jump` is set by the intro effect
  const skip = useRef({ visited: false, jump: () => {} });
  // with a mouse the "ideas in action" card is the cursor (fixed, follows the pointer); without one it stays centred
  const mouse = useSyncExternalStore(subscribeMouse, hasMouse, () => false);

  useEffect(() => {
    if (!mouse) return;
    const el = card.current!;
    gsap.set(el, { x: innerWidth / 2, y: innerHeight / 2 });
    const mx = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
    const my = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });
    // The card is a rectangle centred on the pointer; its clip-path closes in and rounds off into a ball over the navbar, and opens back out on the hero (one element, 450ms expo-out like afashions.net).
    const BALL = "inset(-7px -7px -7px -7px round 7px)";
    const open = () => {
      const boxes = Array.from(el.children, (c) => c as HTMLElement).filter((c) => c !== plate.current);
      const w = Math.max(...boxes.map((b) => b.offsetWidth)) / 2;
      const h = Math.max(...boxes.map((b) => b.offsetHeight)) / 2;
      gsap.set(plate.current, { width: 2 * w, height: 2 * h });
      return `inset(${-h}px ${-w}px ${-h}px ${-w}px round 0px)`;
    };
    gsap.set(el, { clipPath: open() });
    let over = false;
    let away: boolean | null = null;
    const show = (on: boolean) => {
      if (on === over) return;
      over = on;
      gsap.killTweensOf(el, "clipPath"); // not the opacity tween of the scroll check
      // a white plate behind the captions keeps the ball solid while a caption is mid-wipe (the wipe leaves no white under the pointer)
      if (on) skip.current.visited = true;
      gsap.to(plate.current, { opacity: on ? 1 : 0, duration: on ? 0.12 : 0.25, overwrite: true, onComplete: on ? () => skip.current.jump() : undefined });
      gsap.to(el.querySelectorAll(".bg-white span"), { opacity: on ? 0 : 1, duration: on ? 0.2 : 0.3, overwrite: true }); // the ball is plain white, no half a letter in it
      if (on) {
        gsap.set(el, { zIndex: 100 }); // above the navbar while it is a ball
        gsap.to(el, { clipPath: BALL, duration: 0.45, ease: "expo.out" });
      } else {
        gsap.to(el, { clipPath: open(), duration: 0.45, ease: "expo.out", onComplete: () => void gsap.set(el, { zIndex: 40 }) });
      }
    };
    const move = (e: PointerEvent) => {
      mx(e.clientX);
      my(e.clientY);
      const band = document.querySelector("[data-nav]")?.getBoundingClientRect().bottom ?? 0; // the whole navbar strip, not only its links
      show(!away && (e.clientY < band || !!(e.target as Element).closest("a, button, nav")));
    };
    const leave = () => show(false);
    addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    // the card belongs to the hero: faded out whenever the page is scrolled down (also when the page loads already scrolled), in again at the top
    const check = () => {
      const now = scrollY > 80;
      if (now === away) return;
      const first = away === null;
      away = now;
      document.documentElement.classList.toggle("hero-cursor", !now);
      if (now) show(false);
      gsap.to(el, { opacity: now ? 0 : 1, duration: first ? 0 : 0.25 });
    };
    check();
    addEventListener("scroll", check, { passive: true });
    return () => {
      removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("hero-cursor");
      removeEventListener("scroll", check);
    };
  }, [mouse]);

  useEffect(() => {
    const el = photo.current!;
    const first = box1.current!;
    const label = box2.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { p: 0 };

    const apply = () => {
      const k = unit();
      const p = state.p;
      const w = DOT.w + (FULL.w - DOT.w) * p;
      const h = DOT.h + (FULL.h - DOT.h) * p;
      // design coords are relative to a 1024-high stage centred in the viewport
      const dy = (el.clientHeight - 1024 * k) / 2 / k;
      const cx = DOT.x + DOT.w / 2 + (720 - (DOT.x + DOT.w / 2)) * p;
      const cy = DOT.y + DOT.h / 2 + (512 - (DOT.y + DOT.h / 2)) * p + dy;
      el.style.maskSize = el.style.webkitMaskSize = `${w * k}px ${h * k}px`;
      el.style.maskPosition = el.style.webkitMaskPosition = `${(cx - w / 2) * k}px ${(cy - h / 2) * k}px`;
    };

    apply();
    gsap.set([first, label], { width: 0 });
    addEventListener("resize", apply);

    let tl: gsap.core.Timeline | undefined;
    const off = onReady(() => {
      if (reduce) {
        state.p = 1;
        apply();
        gsap.set(label, { width: "100%" });
        return;
      }
      const t = (tl = gsap.timeline({ delay: 0.4 }));
      skip.current.jump = () => t.time() >= t.labels.caps && t.progress(1, false); // only after the photo has grown, so it never snaps
      t
        .to(state, { p: 1, duration: 1.4, ease: "power2.in", onUpdate: apply })
        .addLabel("caps")
        .call(() => skip.current.visited && skip.current.jump(), [], "caps")
        .add(reveal(first), "+=0.1")
        .add(bounceErase(first), "+=1.6")
        .add(reveal(label), "+=0.25");
    });

    return () => {
      off();
      tl?.kill();
      skip.current.jump = () => {};
      removeEventListener("resize", apply);
    };
  }, []);

  return (
    <section data-hero className={`relative h-svh overflow-hidden bg-white ${mouse ? "cursor-none" : ""}`}>
      <div className="absolute left-0 top-1/2 -translate-y-1/2" style={{ width: u(1440), height: u(1024) }}>
        <Image
          src="/img/wordmark.svg"
          alt="Moonstone"
          width={1201}
          height={126}
          priority
          unoptimized
          className="absolute max-w-none"
          style={{ left: u(119.31), top: u(449.2), width: u(1201.375), height: u(125.531) }}
        />
      </div>

      {/* the photo slideshow */}
      <div
        ref={photo}
        className="absolute inset-0"
        style={{
          maskImage: "url(/img/hero-mask.svg)",
          WebkitMaskImage: "url(/img/hero-mask.svg)",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
        }}
      >
        <LoopVideo name="hero" priority className="absolute inset-0 size-full object-cover" />
      </div>

      {/* both captions are the cursor: one point that follows the mouse (fixed), or sits at the screen centre without a mouse; each card is centred on it */}
      <div
        ref={card}
        className={`pointer-events-none ${mouse ? "fixed left-0 top-0 z-40" : "absolute left-1/2 top-1/2"}`}
      >
        <div ref={plate} aria-hidden className="pointer-events-none absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 bg-white opacity-0" />
        {(
          [
            [box1, "culture in motion"],
            [box2, "ideas in action"],
          ] as const
        ).map(([ref, text]) => (
          <div
            key={text}
            className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap"
            style={{ height: u(119), padding: `0 ${u(20)}`, fontSize: u(80) }}
          >
            <span className="invisible flex h-full items-center">{text}</span>
            <div ref={ref} className="absolute left-0 top-0 flex h-full items-center overflow-hidden bg-white text-black">
              <span style={{ marginLeft: u(20) }}>{text}</span>
            </div>
          </div>
        ))}
      </div>
          </section>
  );
}
