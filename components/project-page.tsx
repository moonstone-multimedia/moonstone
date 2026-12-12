"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AboutCta } from "@/components/about-cta";
import { DesktopOnly } from "@/components/desktop-only";
import { ProjectMobile } from "@/components/mobile/project";
import { ctaEnd } from "@/lib/cta";
import { duskOnWhite } from "@/lib/dusk";
import { u, unit } from "@/lib/lenis";
import { PROJECT_TEXT, PROJECTS, type Project } from "@/lib/projects";

gsap.registerPlugin(ScrollTrigger);

/** Figma "Projects" frames (1440 wide): dusk at the top, the project list on the left, the title, the work, then CTA and footer. */
export function ProjectPage({ project }: { project: Project }) {
  return (
    <>
      <DesktopOnly>
        <ProjectDesktop project={project} />
      </DesktopOnly>
      <ProjectMobile project={project} />
    </>
  );
}

function ProjectDesktop({ project }: { project: Project }) {
  const root = useRef<HTMLElement>(null);

  // the list follows the page, then stops with its last name at the end of the work (the lowest photo, text or link) and scrolls away with the page
  useEffect(() => {
    const lists = document.querySelectorAll<HTMLElement>("[data-plist]");
    const move = () => {
      const items = root.current?.querySelectorAll<HTMLElement>("[data-rise]");
      if (!items?.length) return;
      const end = Math.max(...Array.from(items, (e) => e.offsetTop + e.offsetHeight));
      const stop = end - (207.84 + PROJECTS.length * 34) * unit();
      const y = -Math.max(0, scrollY - stop);
      lists.forEach((l) => (l.style.transform = `translateY(${y}px)`));
    };
    move();
    addEventListener("scroll", move, { passive: true });
    addEventListener("resize", move);
    return () => {
      removeEventListener("scroll", move);
      removeEventListener("resize", move);
    };
  }, [project]);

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

      {/* Like the header logo, the names invert against whatever is behind them. The current project is drawn again on top in plain red, because red would invert too. */}
      <ProjectList current={project.slug} blend />
      <ProjectList current={project.slug} />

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

function ProjectList({ current, blend }: { current: string; blend?: boolean }) {
  return (
    <nav
      data-plist
      aria-label={blend ? "Projects" : undefined}
      aria-hidden={blend ? undefined : true}
      className={`fixed z-40 ${blend ? "mix-blend-difference" : "pointer-events-none"}`}
      style={{ left: u(60), top: u(207.84), fontSize: u(20) }}
    >
      <ul>
        {PROJECTS.map((p) => {
          const on = p.slug === current;
          const show = blend ? !on : on;
          return (
            <li key={p.slug} data-in style={{ height: u(34), lineHeight: u(14) }}>
              <Link
                href={`/moonstoned/projects/${p.slug}`}
                aria-current={on ? "page" : undefined}
                tabIndex={blend ? undefined : -1}
                className={`inline-block whitespace-nowrap transition-colors duration-300 ease-out ${
                  show ? (blend ? "pointer-events-auto text-white underline decoration-transparent underline-offset-4 hover:decoration-current" : "pointer-events-auto text-crimson") : "invisible"
                }`}
              >
                {p.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
