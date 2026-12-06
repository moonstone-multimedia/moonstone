"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AboutCta } from "@/components/about-cta";
import { ctaEnd } from "@/lib/cta";
import { duskOnWhite } from "@/lib/dusk";
import { u, unit } from "@/lib/lenis";
import { PROJECT_TEXT, PROJECTS, type Project } from "@/lib/projects";

gsap.registerPlugin(ScrollTrigger);

/** Figma "Projects" frames (1440 wide): dusk at the top, the project list on the left, the title, the work, then CTA and footer. */
export function ProjectPage({ project }: { project: Project }) {
  const root = useRef<HTMLElement>(null);
  const nav = useRef<HTMLElement>(null);

  // the list stays beside the page like a sidebar; once the dusk has scrolled away behind it the text turns dark
  useEffect(() => {
    const set = () => nav.current?.toggleAttribute("data-light", scrollY > 440 * unit());
    set();
    addEventListener("scroll", set, { passive: true });
    return () => removeEventListener("scroll", set);
  }, []);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      // title block and list fade up on arrival
      gsap.from("[data-in]", { autoAlpha: 0, y: 24 * unit(), duration: 0.8, ease: "power2.out", stagger: 0.08, delay: 0.2 });
      // photos and text rise as they enter
      gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) =>
        gsap.from(el, { autoAlpha: 0, y: 60 * unit(), duration: 1, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }),
      );
    }, root);
    return () => ctx.revert();
  }, []);

  const { logo } = project;
  return (
    <main ref={root} className="relative overflow-hidden bg-white text-black" style={{ height: u(ctaEnd(project.cta)) }}>
      <div aria-hidden className="absolute inset-x-0 top-0" style={{ height: u(1018.4), backgroundImage: duskOnWhite }} />

      <nav ref={nav} aria-label="Projects" className="group fixed z-40" style={{ left: u(60), top: u(207.84), fontSize: u(20) }}>
        <ul>
          {PROJECTS.map((p) => (
            <li key={p.slug} data-in style={{ height: u(34), lineHeight: u(14) }}>
              <Link
                href={`/moonstoned/projects/${p.slug}`}
                aria-current={p.slug === project.slug ? "page" : undefined}
                className={`inline-block whitespace-nowrap transition-colors duration-300 ease-out ${p.slug === project.slug ? "text-crimson" : "text-white/50 hover:text-white group-data-[light]:text-black/45 group-data-[light]:hover:text-black"}`}
              >
                {p.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img data-in src={logo.src} alt={project.name} className="absolute max-w-none" style={{ left: u(492.89), top: u(207.84), width: u(logo.w), height: u(logo.h) }} />
      <h1 data-in className="absolute whitespace-nowrap font-normal text-white" style={{ left: u(494.93), top: u(389.42), fontSize: u(20), lineHeight: u(14) }}>
        {project.subtitle}
      </h1>

      {project.blocks.filter((b) => b.t !== "text" || !b.only || b.only === project.slug).map((b, i) =>
        b.t === "img" ? (
          <div key={i} data-rise className="absolute overflow-hidden" style={{ left: u(b.x), top: u(b.y), width: u(b.w), height: u(b.h), borderRadius: u(4) }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={b.src}
              alt=""
              loading="lazy"
              className="absolute max-w-none object-cover"
              style={b.crop ? { width: `${b.crop.w}%`, height: `${b.crop.h}%`, left: `${b.crop.l}%`, top: `${b.crop.t}%` } : { inset: 0, width: "100%", height: "100%" }}
            />
          </div>
        ) : b.t === "text" ? (
          <p key={i} data-rise className="absolute" style={{ left: u(b.x), top: u(b.y), width: u(b.w), fontSize: u(b.heading ? 20 : 16), lineHeight: b.heading ? u(14) : u(20.8) }}>
            {b.text ?? PROJECT_TEXT}
          </p>
        ) : (
          <a key={i} data-rise href={b.href} target="_blank" rel="noopener noreferrer" className="absolute underline underline-offset-4 transition-colors duration-300 hover:text-crimson" style={{ left: u(b.x), top: u(b.y), fontSize: u(16) }}>
            Link to the video
          </a>
        ),
      )}

      <AboutCta top={project.cta} />
    </main>
  );
}
