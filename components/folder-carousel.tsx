"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { COVERS, FOLDERS } from "@/lib/moonstoned";
import { u } from "@/lib/lenis";
import { PROJECTS, type Project } from "@/lib/projects";

// Figma "projects": four folders, one per project (click opens it); the arrow slides them left (until the last one ends at the page edge) (smart animate "Slow", 2.08s) and flips; hovering a folder turns it crimson and lifts the photo (1.25s).
const SLIDE = FOLDERS[FOLDERS.length - 1] + 560 - 1440; // the row slides until the last folder ends at the page edge
const mix = (a: number, b: number) => `calc(var(--u) * (${a} + ${b - a} * var(--p)))`;

const WIN = { w: 454.173, h: 318.498 }; // the photo window at rest
const HOVER_H = 398.9; // and lifted
const ZOOM = 803.1 / 478.74; // the photo grows by this much on hover, about the middle of what shows
// Figma lifts the photo a little more (58.9 design px) so the lower part of the picture shows

/** The cover's rect inside the window at rest and on hover, in design px. */
function cover(slug: string) {
  const c = COVERS[slug];
  const rest = { l: (c.l * WIN.w) / 100, t: (c.t * WIN.h) / 100, w: (c.w * WIN.w) / 100, h: (c.h * WIN.h) / 100 };
  const w = rest.w * ZOOM;
  const h = rest.h * ZOOM;
  const fx = (WIN.w / 2 - rest.l) / rest.w;
  const fy = (WIN.h / 2 - rest.t) / rest.h;
  const clamp = (v: number, min: number) => Math.min(0, Math.max(min, v)); // never show an edge
  const hover = { l: clamp(WIN.w / 2 - fx * w, WIN.w - w), t: clamp(HOVER_H / 2 - fy * h - 58.9, HOVER_H - h), w, h };
  return { rest, hover };
}

export function Folder({ x, project }: { x: number; project: Project }) {
  const { rest, hover } = cover(project.slug);
  const el = useRef<HTMLAnchorElement>(null);
  const tween = useRef<gsap.core.Tween | null>(null);
  useEffect(() => () => void tween.current?.kill(), []);
  const to = (p: number) => {
    tween.current?.kill();
    tween.current = gsap.to(el.current, { "--p": p, duration: 1.25, ease: "power2.inOut" });
  };
  return (
    <Link
      ref={el}
      href={`/moonstoned/projects/${project.slug}`}
      aria-label={`${project.name}: view project`}
      className="absolute top-0 block overflow-hidden"
      style={{ "--p": 0, left: u(x), width: u(560), height: u(491) } as React.CSSProperties}
      onPointerEnter={() => to(1)}
      onPointerLeave={() => to(0)}
      onFocus={() => to(1)}
      onBlur={() => to(0)}
    >
      <div className="absolute" style={{ left: u(45.21), top: u(48.82), width: u(469.573), height: u(393.367) }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/moonstoned/folder-grey.svg" alt="" className="absolute inset-0 size-full max-w-none" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/moonstoned/folder-red.svg" alt="" className="absolute inset-0 size-full max-w-none" style={{ opacity: "var(--p)" }} />
      </div>
      <div className="absolute overflow-hidden" style={{ left: u(52.3), top: mix(98.36, 17.95), width: u(454.173), height: mix(318.5, 398.9), borderRadius: u(30) }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/img/moonstoned/covers/${project.slug}.webp`}
          alt=""
          className="absolute max-w-none"
          style={{ left: mix(rest.l, hover.l), top: mix(rest.t, hover.t), width: mix(rest.w, hover.w), height: mix(rest.h, hover.h) }}
        />
      </div>
      <div
        className="glass-rim absolute overflow-hidden"
        style={{ left: u(45.21), top: mix(115.2, 154.67), width: u(468.338), height: mix(327, 287.5), borderRadius: u(35), backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)" }}
      >
        <div className="absolute inset-0" style={{ background: "rgba(90,90,90,0.2)", opacity: "calc(1 - var(--p))" }} />
        <div className="absolute inset-0" style={{ background: "rgba(179,30,50,0.2)", opacity: "var(--p)" }} />
      </div>
      {/* the hint: the name always, the call to click once the folder opens */}
      <div className="absolute inset-x-0 text-center text-white" style={{ bottom: u(66), fontSize: u(20), opacity: "var(--p)", transform: `translateY(calc(var(--u) * 12 * (1 - var(--p))))` }}>
        <p className="font-medium" style={{ fontSize: u(26) }}>{project.name}</p>
        <p style={{ marginTop: u(6) }}>Click to view project →</p>
      </div>
    </Link>
  );
}

export function FolderCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLElement>(null);
  const open = useRef(false);
  const tween = useRef<gsap.core.Tween | null>(null);
  useEffect(() => () => void tween.current?.kill(), []);

  const toggle = () => {
    open.current = !open.current;
    const s = open.current ? 1 : 0;
    tween.current?.kill();
    tween.current = gsap.to(root.current, { "--s": s, duration: 2.083, ease: "power2.inOut" });
  };

  return (
    <section ref={root} className="relative overflow-hidden bg-white" style={{ height: u(491), "--s": 0 } as React.CSSProperties} aria-label="Projects">
      <div ref={track} className="absolute inset-0" style={{ transform: `translateX(calc(var(--u) * ${-SLIDE} * var(--s)))` }}>
        {FOLDERS.map((x, i) => (
          <Folder key={x} x={x} project={PROJECTS[i]} />
        ))}
      </div>
      <button
        type="button"
        onClick={toggle}
        aria-label="Show more projects"
        className="absolute cursor-pointer"
        style={{ left: u(1335.66), top: u(245.5), width: u(60.316), height: u(60.316) }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/moonstoned/arrow-right.svg" alt="" className="absolute inset-0 size-full" style={{ opacity: "calc(1 - var(--s))" }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/moonstoned/arrow-left.svg" alt="" className="absolute inset-0 size-full" style={{ opacity: "var(--s)" }} />
      </button>
    </section>
  );
}
