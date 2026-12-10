"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AboutCta } from "@/components/about-cta";
import { PROJECT_TEXT, PROJECTS, type Block, type Project } from "@/lib/projects";

gsap.registerPlugin(ScrollTrigger);

type Img = Extract<Block, { t: "img" }>;
type Text = Extract<Block, { t: "text" }>;
type Item = { t: "row"; imgs: Img[] } | { t: "side"; img: Img; text: Text } | Exclude<Block, { t: "img" }>;

/** Photos that sit side by side at the same height in the desktop layout stay side by side; every other photo gets the full width. Text that sits beside a photo on desktop (ITC) goes under it on phones and beside it on tablets. */
function items(project: Project): Item[] {
  const out: Item[] = [];
  for (const b of project.blocks) {
    if (b.t === "text" && b.only && b.only !== project.slug) continue;
    const last = out[out.length - 1];
    if (b.t === "text" && last?.t === "row" && last.imgs.length === 1 && b.x > last.imgs[0].x + last.imgs[0].w && Math.abs(b.y - last.imgs[0].y) < 20) {
      out[out.length - 1] = { t: "side", img: last.imgs[0], text: b };
      continue;
    }
    if (b.t !== "img") {
      out.push(b);
      continue;
    }
    if (last?.t === "row" && Math.abs(last.imgs[0].y - b.y) < 2 && Math.abs(last.imgs[0].h - b.h) < 2) last.imgs.push(b);
    else out.push({ t: "row", imgs: [b] });
  }
  return out;
}

function Photo({ b }: { b: Img }) {
  return (
    <div data-rise className="relative overflow-hidden rounded" style={{ aspectRatio: `${b.w} / ${b.h}` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={b.src}
        alt=""
        loading="lazy"
        className="absolute max-w-none object-cover"
        style={b.crop ? { width: `${b.crop.w}%`, height: `${b.crop.h}%`, left: `${b.crop.l}%`, top: `${b.crop.t}%` } : { inset: 0, width: "100%", height: "100%" }}
      />
    </div>
  );
}

/** A project page for phones and tablets (Figma "Projects · … / Mobile"): title block and project chips on the dusk, then the work, the CTA and the footer. */
export function ProjectMobile({ project }: { project: Project }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-in]", { autoAlpha: 0, y: 16, duration: 0.7, ease: "power2.out", stagger: 0.07, delay: 0.15 });
      gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) =>
        gsap.from(el, { autoAlpha: 0, y: 32, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 92%", once: true } }),
      );
    }, root);
    return () => ctx.revert();
  }, [project]);

  const { logo } = project;
  return (
    <main ref={root} className="bg-white text-black lg:hidden">
      <header className="px-5 pb-8 pt-[104px] text-white md:px-10" style={{ backgroundImage: "linear-gradient(to bottom, #0a0a0a 0%, #0c3046 38%, #024064 75%, #0f4c75 100%)" }}>
        <div className="mx-auto max-w-[720px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img data-in src={logo.src} alt={project.name} className="block h-auto" style={{ width: Math.min(logo.w, 220) }} />
          <h1 data-in className="mt-4 text-xl font-light leading-7 md:text-2xl">
            {project.subtitle}
          </h1>
          <nav data-in aria-label="Projects" className="mt-5">
            <ul className="flex flex-wrap gap-2">
              {PROJECTS.map((p) => {
                const on = p.slug === project.slug;
                return (
                  <li key={p.slug}>
                    <Link
                      href={`/moonstoned/projects/${p.slug}`}
                      aria-current={on ? "page" : undefined}
                      // the chip is 28px tall; the extra padding on the link makes the tap area at least 44px
                      className={`relative inline-flex h-7 items-center rounded-full px-3 text-xs after:absolute after:-inset-x-1 after:-inset-y-2 after:content-[''] ${on ? "bg-white text-crimson" : "bg-white/15 text-white"}`}
                    >
                      {p.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-[720px] space-y-4 px-5 py-8 md:px-0">
        {items(project).map((it, i) =>
          it.t === "row" ? (
            <div key={i} className={`grid gap-3 ${it.imgs.length === 3 ? "grid-cols-3" : it.imgs.length > 3 ? "grid-cols-2 md:grid-cols-4" : it.imgs.length === 2 ? "grid-cols-2" : ""}`}>
              {it.imgs.map((b) => (
                <Photo key={b.src} b={b} />
              ))}
            </div>
          ) : it.t === "side" ? (
            <div key={i} className="grid gap-4 md:grid-cols-[minmax(0,5fr)_minmax(0,4fr)] md:items-start md:gap-6">
              <Photo b={it.img} />
              <p data-rise className="text-base font-light leading-6">
                {it.text.text ?? PROJECT_TEXT}
              </p>
            </div>
          ) : it.t === "text" ? (
            <p key={i} data-rise className={it.heading ? "pt-2 text-xl" : "text-base font-light leading-6"}>
              {it.text ?? PROJECT_TEXT}
            </p>
          ) : (
            <a key={i} data-rise href={it.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-base underline underline-offset-4">
              Link to the video
            </a>
          ),
        )}
      </div>
      <AboutCta />
    </main>
  );
}
