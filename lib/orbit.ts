import gsap from "gsap";
import { u } from "@/lib/lenis";

/** Scroll distance (px) the how-we-work constellation stays locked for. */
export const ORBIT_SCROLL = 3380;
/** Top of the 1024-high stage when it is centred on the screen (negative on short screens). */
export const ORBIT_OFF = `calc((100svh - ${u(1024)}) / 2)`;

/** Design px height of the progress section below the moon (the page adds it to its own height). */
export const PROGRESS_H = 1900;

// Shared by the desktop stage (components/orbit-stage.tsx) and the phone stage (components/mobile/how-orbit.tsx).
export const ORBIT_STEP = 4; // seconds each change takes (Figma smart animate)
export const ORBIT_HOLD = 2; // units a caption rests before the next step (not in Figma)
/** Dot angle on the first ring (CSS degrees). Four steps add up to one full turn, so the loop is seamless. */
export const ORBIT_ANGLES = [-177.02, -87.02, 2.98, 92.98, 182.98];
export const ORBIT_PAN = 100 / 12; // % of the 3-copy texture strip per step (a quarter of one texture width)

/** The four captions' words (the bold italic start, the rest of the title) and body lines. */
export const ORBIT_TEXT = [
  { word: "Cooking Up", rest: " Live Experiences", body: ["We don’t just put artists on a stage.", "We create reasons for them to share one."] },
  { word: "Marketing", rest: " the Future", body: ["Culture first.", "Strategy always."] },
  { word: "Keeping", rest: " Everyone in the Loop", body: ["No guessing games.", "Just good communication."] },
  { word: "Local Frequencies.", rest: " Global Ears.", body: ["A sound of our own.", "A world waiting to hear it."] },
] as const;

/** 1 -> 2 -> 3 -> 4 -> 1: every step turns the moon strip, moves the dot and swaps the caption. */
export function orbitSteps(strip: HTMLElement, dot: HTMLElement, caps: HTMLElement[]) {
  const steps = gsap.timeline({ defaults: { immediateRender: false } });
  for (let i = 0; i < ORBIT_TEXT.length - 1; i++) {
    const at = i * (ORBIT_HOLD + ORBIT_STEP);
    steps
      .fromTo(strip, { xPercent: -ORBIT_PAN * i }, { xPercent: -ORBIT_PAN * (i + 1), duration: ORBIT_STEP, ease: "power2.inOut" }, at)
      .fromTo(dot, { rotation: ORBIT_ANGLES[i] }, { rotation: ORBIT_ANGLES[i + 1], duration: ORBIT_STEP, ease: "power2.inOut" }, at)
      .fromTo(caps[i], { opacity: 1 }, { opacity: 0, duration: 1, ease: "power1.in" }, at)
      .fromTo(caps[i + 1], { opacity: 0 }, { opacity: 1, duration: 1, ease: "power1.out" }, at + ORBIT_STEP - 1);
  }
  steps.to({}, { duration: ORBIT_HOLD }); // the last caption rests before the lock ends
  return steps;
}

/** Scroll distance (px) the phone and tablet moon stays locked for. */
export const MOBILE_ORBIT_SCROLL = 3000;
