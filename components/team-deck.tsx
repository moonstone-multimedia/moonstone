"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DESKTOP, getLenis, u, unit as deskUnit, unitAt } from "@/lib/lenis";
import { TEAM } from "@/lib/team";

gsap.registerPlugin(ScrollTrigger);

const STEP = 450; // design px of scroll per card with a mouse
const REST = 0.6; // scroll left at the end with only the last card on screen, so no leaving card is caught half way
const EXTRA = STEP * (TEAM.length - 1 + REST);
const EXIT = { x: 1112.4, y: 0, scale: 1, rot: 20 }; // Figma (Bidisha exit frame): the leaving card ends turned 20 degrees clockwise, 1112 right, same size and height, off the frame
const CARD = { left: 505.5, top: 181, w: 426, h: 592 };
const GHOSTS = [
  { left: 471, top: 209 },
  { left: 582, top: 211 },
]; // two faded cards behind the stack; they go when the 4th and 5th card have left

type Mode = "mouse" | "touch" | "still";
const FINE = "(hover: hover) and (pointer: fine) and (min-width: 1024px)"; // below 1024 the deck is swiped, with a finger or a mouse
const REDUCED = "(prefers-reduced-motion: reduce)";
const getMode = (): Mode => (matchMedia(REDUCED).matches ? "still" : matchMedia(FINE).matches ? "mouse" : "touch");
const subscribe = (cb: () => void) => {
  const qs = [matchMedia(FINE), matchMedia(REDUCED)];
  qs.forEach((q) => q.addEventListener("change", cb));
  return () => qs.forEach((q) => q.removeEventListener("change", cb));
};

const Face = ({ s, name, role, photo, size, dim }: { s: number; name: string; role: string; photo?: string; size: number; dim?: boolean }) => (
  <>
    {photo ? (
      <Image
        src={photo}
        alt=""
        draggable={false} // a mouse drag on the photo would start the browser's image drag and cancel the swipe
        width={748}
        height={938}
        className="absolute bg-[#c4c4c4] object-cover"
        style={{ left: u(26.5 * s), top: u(26 * s), width: u(374 * s), height: u(469 * s), borderRadius: u(11 * s) }}
      />
    ) : (
      // the faded cards behind the stack stay plain (no photo), like Figma
      <div className="absolute bg-[#c4c4c4]" style={{ left: u(26.5 * s), top: u(26 * s), width: u(374 * s), height: u(469 * s), borderRadius: u(11 * s) }} />
    )}
    <p
      data-text
      className="absolute"
      style={{
        left: u(26.5 * s),
        top: u(518 * s),
        width: u(374 * s),
        fontSize: u(size),
        lineHeight: 1.15,
        opacity: dim ? 0 : 1,
      }}
    >
      <span className="font-medium">{name}</span>
      <br />
      <span style={{ fontWeight: 300 }}>{role}</span>
    </p>
  </>
);

/**
 * Figma "About" team deck. Mouse: the section pins and the cards fly off to the right as you scroll (scrubbed).
 * Touch: the top card follows the finger and leaves in the direction of the swipe. The last card stays.
 */
export function TeamDeck({ flow }: { flow?: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const fit = useRef<HTMLDivElement>(null);
  const dragged = useRef(false); // a swipe on touch must not count as a click

  // clicking a card scrolls to that person's section in the bios below
  const goTo = (i: number) => {
    if (dragged.current) return void (dragged.current = false);
    const row = document.getElementById(`team-${i}`);
    if (!row) return;
    const offset = -120 * deskUnit();
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(row, { offset, duration: 1.6 });
    else scrollTo({ top: row.getBoundingClientRect().top + scrollY + offset, behavior: "auto" });
  };
  const mode = useSyncExternalStore(subscribe, getMode, () => "still" as Mode);

  useEffect(() => {
    if (mode === "still" || (flow && innerWidth >= DESKTOP)) return; // the phone copy sleeps on desktop widths (it is hidden there)
    const el = wrap.current!;
    // design px to screen px: the screen width on desktop, the scale the phone layout gave this deck below it
    const unit = () => (innerWidth >= DESKTOP ? deskUnit() : unitAt(el));
    const inner = fit.current!;
    const cards = gsap.utils.toArray<HTMLElement>("[data-card]", el);
    const ghosts = gsap.utils.toArray<HTMLElement>("[data-ghost]", el);
    // the cards are translucent: a card shows its caption only once it is the top one
    const texts = cards.map((c) => c.querySelector<HTMLElement>("[data-text]")!);
    const out = (dir: number) => ({
      x: () => dir * EXIT.x * unit(),
      y: () => EXIT.y * unit(),
      scale: EXIT.scale,
      rotation: dir * EXIT.rot,
    });

    if (mode === "mouse") {
      // the page below the deck moves down by the pin length (CSS var in design px, so it follows the width)
      const root = document.documentElement;
      root.style.setProperty("--team-extra", String(EXTRA));
      // on a short window (wide and not tall) the whole deck, title included, is scaled down to fit while it is pinned
      const shrink = () =>
        gsap.set(inner, {
          scale: Math.min(1, (innerHeight * 0.94) / (773 * unit())),
        });
      shrink();
      ScrollTrigger.addEventListener("refreshInit", shrink);
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: {
            trigger: el,
            start: "center center",
            end: () => `+=${EXTRA * unit()}`,
            pin: true,
            pinSpacing: false,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
        cards
          .slice(0, -1)
          .forEach((c, i) => tl.to(c, { ...out(1), duration: 1 }, i).to(texts[i + 1], { opacity: 1, duration: 1 }, i));
        tl.to(ghosts[0], { opacity: 0, duration: 1 }, 3).to(ghosts[1], { opacity: 0, duration: 1 }, 4).to({}, { duration: REST }, TEAM.length - 1);
      }, el);
      ScrollTrigger.refresh();
      return () => {
        ScrollTrigger.removeEventListener("refreshInit", shrink);
        ctx.revert();
        gsap.set(inner, { clearProps: "transform" });
        root.style.removeProperty("--team-extra");
        ScrollTrigger.refresh();
      };
    }

    // touch: drag the top card; release past a quarter of its width (or a flick) to send it off that way
    let top = 0;
    const dirs: number[] = []; // which way each swiped card left, so it comes back from that side
    let locked = false; // while the swiped cards are dealt back by scrolling, the page is held at the deck
    let drag: { id: number; x0: number; t0: number; dx: number } | null = null;
    const reach = () => 600 * unit();
    const place = (c: HTMLElement, dx: number) => {
      const p = Math.min(Math.abs(dx) / reach(), 1);
      gsap.set(c, {
        x: dx,
        y: EXIT.y * unit() * p,
        scale: 1 + (EXIT.scale - 1) * p,
        rotation: Math.sign(dx) * EXIT.rot * p,
      });
    };
    const down = (e: PointerEvent) => {
      const c = cards[top];
      if (locked || top >= cards.length - 1 || !c.contains(e.target as Node)) return;
      gsap.killTweensOf(c);
      dragged.current = false;
      drag = { id: e.pointerId, x0: e.clientX, t0: performance.now(), dx: 0 };
      c.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      drag.dx = e.clientX - drag.x0;
      if (Math.abs(drag.dx) > 8 * unit()) dragged.current = true;
      place(cards[top], drag.dx);
    };
    const up = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const c = cards[top];
      const { dx, t0 } = drag;
      drag = null;
      const fast = Math.abs(dx) / (performance.now() - t0) > 0.5 && Math.abs(dx) > 20 * unit();
      if (e.type === "pointerup" && (Math.abs(dx) > CARD.w * 0.25 * unit() || fast)) {
        gsap.to(c, {
          ...out(Math.sign(dx)),
          duration: 0.5,
          ease: "power2.out",
        });
        dirs[top] = Math.sign(dx);
        top++;
        gsap.to(texts[top], { opacity: 1, duration: 0.5 });
        if (top >= 4) gsap.to(ghosts[top - 4], { opacity: 0, duration: 0.5 });
      } else {
        gsap.to(c, { x: 0, y: 0, scale: 1, rotation: 0, duration: 0.3, ease: "power2.out" });
      }
    };
    // scrolling up past the whole deck deals every card back at once
    const reset = () => {
      drag = null;
      if (!top) return;
      top = 0;
      dirs.length = 0;
      gsap.killTweensOf([...cards, ...ghosts, ...texts]);
      gsap.to(cards, { x: 0, y: 0, scale: 1, rotation: 0, duration: 0.6, ease: "power2.out", stagger: 0.05 });
      gsap.to(texts, { opacity: (i) => (i ? 0 : 1), duration: 0.4 });
      gsap.to(ghosts, { opacity: 0.18, duration: 0.4 });
    };

    // Coming back up to the deck after swiping some cards: the page is held at the deck and exactly those cards return one by one,
    // the last one swiped first, driven by the scroll (up deals them back, down sends them off again). When the last one is home
    // (or you scroll back down with them still away) the page is let go.
    let release = () => {};
    const lock = () => {
      if (locked || !top) return;
      locked = true;
      const n = top;
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(lockTrigger.start, { immediate: true, force: true });
      else scrollTo(0, lockTrigger.start);
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
      document.documentElement.style.touchAction = "none";
      // a phone may still be flinging when this fires: keep putting the page back at the deck while it is held
      const pin = () => {
        if (Math.abs(scrollY - lockTrigger.start) > 1) scrollTo(0, lockTrigger.start);
      };
      gsap.ticker.add(pin);
      const tl = gsap.timeline({ paused: true });
      for (let k = n - 1; k >= 0; k--) {
        const at = n - 1 - k;
        const dir = dirs[k] || 1;
        tl.fromTo(cards[k], { x: dir * EXIT.x * unit(), y: EXIT.y * unit(), scale: EXIT.scale, rotation: dir * EXIT.rot }, { x: 0, y: 0, scale: 1, rotation: 0, duration: 1, ease: "power2.out" }, at);
        tl.to(texts[k + 1], { opacity: 0, duration: 1 }, at);
        if (k >= 3 && ghosts[k - 3]) tl.to(ghosts[k - 3], { opacity: 0.18, duration: 1 }, at);
      }
      // one scroll gesture (a wheel flick or a swipe) deals back exactly one card; further input waits until it has landed
      let q = 0;
      let busy = false;
      const advance = (dir: number) => {
        // dir > 0: scrolling up
        if (busy) return;
        if (dir < 0 && q <= 0) return release(); // scrolling back down with every card still away
        busy = true;
        q = Math.min(1, Math.max(0, q + dir / n));
        gsap.to(tl, {
          progress: q,
          duration: 0.55,
          ease: "power2.out",
          overwrite: true,
          onComplete: () => {
            if (q >= 1) {
              top = 0;
              dirs.length = 0;
              release();
            }
          },
        });
        setTimeout(() => (busy = false), 450);
      };
      let wheelIdle: ReturnType<typeof setTimeout>;
      let wheelDone = false; // one card per wheel burst: a trackpad fling sends events for a second or more
      const wheel = (e: WheelEvent) => {
        e.preventDefault();
        clearTimeout(wheelIdle);
        wheelIdle = setTimeout(() => (wheelDone = false), 120);
        if (wheelDone || Math.abs(e.deltaY) < 4) return;
        wheelDone = true;
        advance(e.deltaY < 0 ? 1 : -1);
      };
      let y0 = 0;
      let swiped = false;
      const start = (e: TouchEvent) => {
        y0 = e.touches[0].clientY;
        swiped = false;
      };
      const move = (e: TouchEvent) => {
        e.preventDefault();
        const dy = e.touches[0].clientY - y0;
        if (swiped || Math.abs(dy) < 24) return;
        swiped = true;
        advance(dy > 0 ? 1 : -1); // a finger moving down scrolls the page up
      };
      addEventListener("wheel", wheel, { passive: false });
      addEventListener("touchstart", start, { passive: true });
      addEventListener("touchmove", move, { passive: false });
      release = () => {
        clearTimeout(wheelIdle);
        removeEventListener("wheel", wheel);
        removeEventListener("touchstart", start);
        removeEventListener("touchmove", move);
        gsap.ticker.remove(pin);
        document.documentElement.style.overflow = "";
        document.documentElement.style.touchAction = "";
        getLenis()?.start();
        locked = false;
        release = () => {};
      };
    };
    const lockTrigger = ScrollTrigger.create({ trigger: el, start: "top top+=24", end: "+=1", onEnterBack: lock });
    const back = ScrollTrigger.create({ trigger: el, start: "top bottom", end: "bottom top", onLeaveBack: reset });
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return () => {
      release();
      lockTrigger.kill();
      back.kill();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      gsap.killTweensOf([...cards, ...ghosts, ...texts]);
      gsap.set([...cards, ...ghosts], { clearProps: "transform,opacity" });
      gsap.set(texts, { opacity: (i) => (i ? 0 : 1) });
    };
  }, [mode, flow]);

  return (
    <div
      ref={wrap}
      className={`${flow ? "relative" : "absolute left-0"} w-full text-black`}
      style={flow ? { height: u(773) } : { top: "calc(var(--u) * (1932 + var(--intent-extra, 0)))", height: u(773) }}
    >
      <div ref={fit} className={flow ? "absolute left-1/2 top-0 h-full -translate-x-1/2" : "absolute inset-0"} style={flow ? { width: u(1440) } : undefined}>
        <h2
          className="absolute w-full text-center text-white"
          style={{ top: u(0.29), fontSize: u(60), fontWeight: 300 }}
        >
          Team
        </h2>

        {GHOSTS.map((g, i) => (
          <div
            key={i}
            data-ghost
            aria-hidden
            className="absolute"
            style={{
              left: u(g.left),
              top: u(g.top),
              width: u(385.1),
              height: u(535.16),
              borderRadius: u(22.6),
              background: "rgba(217,217,217,0.2)",
              opacity: 0.18,
            }}
          >
            <Face s={0.904} name={TEAM[1].name} role={TEAM[1].role} size={19.526} />
          </div>
        ))}

        {TEAM.map((m, i) => (
          <div
            key={m.name}
            data-card
            role="link"
            tabIndex={0}
            aria-label={`${m.name}: read more below`}
            onClick={() => goTo(i)}
            onKeyDown={(e) => e.key === "Enter" && goTo(i)}
            className="glass-rim absolute cursor-pointer select-none"
            style={{
              left: u(CARD.left),
              top: u(CARD.top),
              width: u(CARD.w),
              height: u(CARD.h),
              borderRadius: u(25),
              // Figma: dark grey at the top left going to a faint blue-grey at the bottom right, with a thin blue edge on the left and bottom
              background: "linear-gradient(rgba(217,217,217,0.2), rgba(217,217,217,0.2)), linear-gradient(160deg, #0a0a0a 25%, #183246 100%)",
              boxShadow: "inset 1.5px -1.5px 2px -1px rgba(40,140,255,0.5)",
              zIndex: TEAM.length - i,
              touchAction: mode === "touch" ? "pan-y" : undefined,
            }}
          >
            <Face s={1} name={m.name} role={m.role} photo={m.photo} size={21.6} dim={i > 0} />
          </div>
        ))}
      </div>
    </div>
  );
}
