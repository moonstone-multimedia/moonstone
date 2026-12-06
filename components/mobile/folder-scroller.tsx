"use client";

import { useRef } from "react";
import Link from "next/link";
import { Folder } from "@/components/folder-carousel";
import { PROJECTS } from "@/lib/projects";

/** The project folders for phones and tablets: a swipeable row that snaps to a folder, with arrows. Tapping a folder opens its project. */
export function FolderScroller() {
  const row = useRef<HTMLUListElement>(null);
  const go = (dir: 1 | -1) => {
    const el = row.current!;
    const item = el.children[0] as HTMLElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (item.offsetWidth + 16), behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <section aria-label="Projects" className="relative bg-white pb-10">
      <ul
        ref={row}
        data-lenis-prevent-touch
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:px-10 [&::-webkit-scrollbar]:hidden"
      >
        {PROJECTS.map((p) => (
          <li key={p.slug} className="shrink-0 snap-center" style={{ "--u": "calc(min(76vw, 330px) / 560)" } as React.CSSProperties}>
            <div className="relative" style={{ width: "calc(var(--u) * 560)", height: "calc(var(--u) * 491)" }}>
              <Folder x={0} project={p} />
            </div>
            <Link href={`/moonstoned/projects/${p.slug}`} className="block min-h-11 pt-2 text-center">
              <span className="block text-base font-medium">{p.name}</span>
              <span className="block text-sm font-light text-black/60">Tap to view project →</span>
            </Link>
          </li>
        ))}
      </ul>
      {(["left", "right"] as const).map((side) => (
        <button
          key={side}
          type="button"
          aria-label={side === "left" ? "Previous project" : "Next project"}
          onClick={() => go(side === "left" ? -1 : 1)}
          className={`absolute top-[110px] flex size-11 items-center justify-center rounded-full bg-white/90 shadow ${side === "left" ? "left-2" : "right-2"}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/img/moonstoned/arrow-${side}.svg`} alt="" className="size-9" />
        </button>
      ))}
    </section>
  );
}
