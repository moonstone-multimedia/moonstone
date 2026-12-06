import type { PageSeo } from "@/lib/seo";

const LOREM =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";

/** Every project photo is a placeholder until the real ones arrive (the Figma photo frames are empty). */
export const PROJECT_PHOTO = "/img/projects/photo.jpg";

/** One absolutely placed item of a project page, in Figma design px (x, y, w, h from the 1440 wide frame). */
export type Block =
  | { t: "img"; x: number; y: number; w: number; h: number }
  | { t: "text"; x: number; y: number; w: number; text?: string; heading?: boolean }
  | { t: "link"; x: number; y: number; href: string };

export type Project = {
  slug: string;
  /** name in the left list and on the folder */
  name: string;
  subtitle: string;
  logo: { src: string; w: number; h: number };
  /** Figma y of the "Let's build something" box; the page ends below it */
  cta: number;
  blocks: Block[];
};

const rareGrid: Block[] = [
  { t: "img", x: 492.89, y: 454.64, w: 515.23, h: 342.77 },
  { t: "img", x: 1018.26, y: 454.64, w: 361.98, h: 695.55 },
  { t: "img", x: 492.89, y: 807.38, w: 515.23, h: 342.82 },
  { t: "text", x: 494.93, y: 1250.19, w: 885.31 },
  { t: "img", x: 492.89, y: 1433.19, w: 438.63, h: 659.31 },
  { t: "img", x: 941.61, y: 1433.19, w: 438.63, h: 659.31 },
  { t: "img", x: 492.89, y: 2102.43, w: 887.35, h: 322.22 },
];

const disha = { src: "/img/projects/disha-logo.png", w: 419.23, h: 81.57 };

/** Order is the order of the left list and of the folders. */
export const PROJECTS: Project[] = [
  {
    slug: "zeiss-vision-center",
    name: "Zeiss Vision Center",
    subtitle: "E Commerce Shoot 2026",
    logo: disha,
    cta: 3736.43,
    blocks: [
      { t: "img", x: 492.65, y: 454.64, w: 515.23, h: 342.77 },
      { t: "img", x: 1018, y: 455, w: 362, h: 695 },
      { t: "img", x: 493, y: 807, w: 515, h: 343 },
      { t: "text", x: 494.69, y: 1250.19, w: 885.31 },
      { t: "img", x: 493, y: 1424.95, w: 438.37, h: 658.92 },
      { t: "img", x: 941.63, y: 1424.95, w: 438.37, h: 658.92 },
      { t: "img", x: 493, y: 2093.73, w: 214.09, h: 321.81 },
      { t: "img", x: 717.3, y: 2093.73, w: 214.09, h: 321.81 },
      { t: "img", x: 941.6, y: 2093.73, w: 214.09, h: 321.81 },
      { t: "img", x: 1165.9, y: 2093.73, w: 214.09, h: 321.81 },
      { t: "text", x: 494.69, y: 2524.65, w: 300, text: "Zeiss Anniversary", heading: true },
      { t: "text", x: 494.69, y: 2588.65, w: 885.31 },
      { t: "img", x: 492.65, y: 2771.65, w: 887.35, h: 665.22 },
      { t: "link", x: 495, y: 3455, href: "#" },
    ],
  },
  {
    slug: "rare-by-rani",
    name: "Rare By Rani",
    subtitle: "Product Shoot & Owner Portfolio",
    logo: { src: "/img/projects/rare-logo.svg", w: 167.99, h: 73.29 },
    cta: 2724.3,
    blocks: rareGrid,
  },
  {
    slug: "disha-eye-hospitals",
    name: "Disha Eye Hospitals",
    subtitle: "Voice of Sight - Documentary",
    logo: { ...disha, w: 300, h: 58.37 },
    cta: 1435.43,
    blocks: [
      { t: "img", x: 492.89, y: 454.64, w: 887.35, h: 540 },
      { t: "text", x: 494.93, y: 1057, w: 885.31 },
      { t: "link", x: 494.93, y: 1196, href: "#" },
    ],
  },
  {
    slug: "itc",
    name: "ITC",
    subtitle: "4 Year Anniversary of Avartana",
    logo: { src: "/img/projects/itc-logo.svg", w: 255.07, h: 79.65 },
    cta: 1435.43,
    blocks: [
      { t: "img", x: 492.89, y: 453.64, w: 418.1, h: 742.86 },
      { t: "text", x: 955.39, y: 453.64, w: 424.61 },
    ],
  },
  {
    slug: "disha-optix-madhyamgram",
    name: "Disha Optix Madhyamgram",
    subtitle: "Social Media Marketing",
    logo: { ...disha, w: 300, h: 58.37 },
    cta: 2723.5,
    blocks: rareGrid,
  },
];

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const PROJECT_TEXT = LOREM;

export function projectPage(p: Project): PageSeo {
  return {
    path: `/moonstoned/projects/${p.slug}`,
    name: p.name,
    title: `${p.name} | ${p.subtitle}`,
    description: `${p.name}: ${p.subtitle}. A project by Moonstone*d, the marketing arm of Moonstone Multimedia in Kolkata and Mumbai.`,
    image: "/og/moonstoned.jpg",
    imageAlt: `${p.name} by Moonstone*d`,
  };
}
