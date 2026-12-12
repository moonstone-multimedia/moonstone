import type { PageSeo } from "@/lib/seo";

const LOREM =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";

/** One absolutely placed item of a project page, in Figma design px (x, y, w, h from the 1440 wide frame). */
/** Where the photo sits inside its frame, as % of the frame (Figma crops some photos). */
export type Crop = { w: number; h: number; l: number; t: number };

export type Block =
  | { t: "img"; src: string; x: number; y: number; w: number; h: number; crop?: Crop }
  | { t: "text"; x: number; y: number; w: number; text?: string; heading?: boolean; only?: string }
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

/** Figma "Projects" (Zeiss, the first project, has the real photos): every project page uses this layout and these photos until its own are ready. */
const layout: Block[] = [
  { t: "img", src: "/img/projects/p1.webp", x: 492.65, y: 454.64, w: 515.23, h: 342.77 },
  { t: "img", src: "/img/projects/p3.webp", x: 1018, y: 455, w: 362, h: 695, crop: { w: 127.74, h: 100.01, l: -16.1, t: -0.01 } },
  { t: "img", src: "/img/projects/p2.webp", x: 493, y: 807, w: 515, h: 343, crop: { w: 100, h: 225.69, l: 0, t: -66.71 } },
  { t: "text", x: 494.69, y: 1250.19, w: 885.31, text: "The 2026 e-commerce campaign takes eyewear beyond the confines of conventional catalogue photography. Drawing inspiration from contemporary fashion editorials, the shoot brings together eclectic styling, distinctive faces and bold compositions. From understated elegance to statement silhouettes, each frame finds its own visual identity, reflecting the versatility of ZEISS Vision Center by Disha’s luxury eyewear collection." },
  { t: "img", src: "/img/projects/p4.webp", x: 493, y: 1424.95, w: 438.37, h: 658.92 },
  { t: "img", src: "/img/projects/p5.webp", x: 941.63, y: 1424.95, w: 438.37, h: 658.92 },
  { t: "img", src: "/img/projects/p9.webp", x: 493, y: 2093.73, w: 214.09, h: 321.81 },
  { t: "img", src: "/img/projects/p8.webp", x: 717.3, y: 2093.73, w: 214.09, h: 321.81 },
  { t: "img", src: "/img/projects/p7.webp", x: 941.6, y: 2093.73, w: 214.09, h: 321.81 },
  { t: "img", src: "/img/projects/p6.webp", x: 1165.9, y: 2093.73, w: 214.09, h: 321.81 },
  { t: "text", x: 494.69, y: 2524.65, w: 300, text: "Zeiss Anniversary", heading: true, only: "zeiss-vision-center" },
  { t: "text", x: 494.69, y: 2588.65, w: 885.31, text: "Using chess as a metaphor for precision, strategy and personal style, the campaign brings together playful rivalry, editorial fashion and cinematic storytelling. Every move is deliberate, choosing the right eyewear is an expression of intent and character. Set against a vintage-inspired backdrop with rich tones and curated styling, the film positions eyewear as an extension of character, where every frame, much like every move, is a deliberate choice. Conceived as an anniversary campaign, the campaign showcases the versatility of ZEISS Vision Center by Disha’s eyewear collection, celebrating diverse personalities, aesthetics and occasions." },
  { t: "img", src: "/img/projects/video.webp", x: 495, y: 2771.65, w: 885, h: 663.45, crop: { w: 119.7, h: 103.21, l: -9.85, t: -3.16 } },
  { t: "link", x: 495, y: 3455, href: "https://www.instagram.com/reel/DSScDizkodY/" },
];

const R = "/img/projects/rare-by-rani";
/** Figma 152:27294. */
const rare: Block[] = [
  { t: "img", src: `${R}/1801.webp`, x: 492.89, y: 454.64, w: 515.23, h: 342.77 },
  { t: "img", src: `${R}/2223.webp`, x: 1018.26, y: 454.64, w: 361.98, h: 695.55 },
  { t: "img", src: `${R}/2409.webp`, x: 492.89, y: 807.38, w: 515.23, h: 342.82 },
  { t: "text", x: 494.93, y: 1250.19, w: 885.31, text: "The idea behind the shoot was to capture Rare by Rani’s furniture in a way that felt both aspirational and lived-in. The product photographs focus on the beauty of the wood, the finer design details and how each piece can be styled in an everyday setting. Clean backgrounds with carefully placed accents allow the natural wood grains, craftsmanship and thoughtful design to take centre stage. The shoot also included a personal portfolio of the owner, introducing the face and personality behind the brand." },
  { t: "img", src: `${R}/woodwave-1.webp`, x: 492.89, y: 1433.19, w: 438.63, h: 659.31 },
  { t: "img", src: `${R}/1335.webp`, x: 941.61, y: 1433.19, w: 438.63, h: 659.31 },
  { t: "img", src: `${R}/1723.webp`, x: 492.89, y: 2102.43, w: 887.35, h: 322.22 },
];

const VIDEO = "https://drive.google.com/file/d/16_2fm29rVXFMq02BbnZcdxVdSA1iKpQu/view?usp=sharing";
/** Figma 152:27430. */
const voice: Block[] = [
  { t: "img", src: "/img/projects/disha-eye-hospitals/voice-of-sight.webp", x: 492.89, y: 453.64, w: 887.35, h: 498.79 },
  { t: "link", x: 494.93, y: 966.21, href: VIDEO },
  { t: "text", x: 494.93, y: 1052.44, w: 885.31, text: "The idea behind Specsmart’s digital presence was simple: to make affordable eyewear aspirational. From developing a focused content strategy to curating shoots, the creative direction centred around the brand’s everyday audience. Through photography, social media content and digital advertisements, the objective was to establish Specsmart as a trusted destination for accessible eyewear and reinforce the idea that good style doesn’t need a premium price tag." },
];

/** Figma 152:27773: the text sits beside the photo. */
const itc: Block[] = [
  { t: "img", src: "/img/projects/itc/avartana.webp", x: 492.89, y: 453.64, w: 418.1, h: 742.86 },
  { t: "text", x: 955.39, y: 453.64, w: 424.61, text: "To celebrate four years of Avartana at ITC Royal Bengal, the team approached us to create a digital film that captured the restaurant’s distinctive culinary philosophy and personality. Through creative direction and videography, the anniversary narrative was brought to life with a playful approach to storytelling, balancing Avartana’s refined dining experience with warmth, wit and character." },
];

const O = "/img/projects/disha-eye-hospitals";
/** Figma 152:27599 (the work that was Disha Optix's), shifted down to sit under the documentary on the Disha Eye Hospitals page. */
const OPTIX_DY = 1314 - 454.22;
const optixWork: Block[] = [
  { t: "img", src: `${O}/1801.webp`, x: 492.89, y: 454.22, w: 515.23, h: 342.77 },
  { t: "img", src: `${O}/2223.webp`, x: 1018.26, y: 454.21, w: 361.98, h: 695.55 },
  { t: "img", src: `${O}/2409.webp`, x: 492.89, y: 806.95, w: 515.23, h: 342.82 },
  { t: "text", x: 494.93, y: 1249.76, w: 885.31 },
  { t: "img", src: `${O}/woodwave-1.webp`, x: 492.89, y: 1432.76, w: 289.27, h: 434.8 },
  { t: "img", src: `${O}/1335-1.webp`, x: 791.93, y: 1432.76, w: 289.27, h: 434.8 },
  { t: "img", src: `${O}/1335-2.webp`, x: 1090.97, y: 1432.76, w: 289.27, h: 434.8 },
  { t: "img", src: `${O}/woodwave-2.webp`, x: 492.89, y: 1877.5, w: 438.63, h: 545.41 },
  { t: "img", src: `${O}/specs.webp`, x: 941.52, y: 1877.5, w: 438.72, h: 545.41 },
];
const eye: Block[] = [
  ...voice,
  { t: "text", x: 494.93, y: 1250, w: 300, text: "Social Media Marketing", heading: true },
  ...optixWork.map((b) => ({ ...b, y: b.y + OPTIX_DY })),
];

const disha = { src: "/img/projects/disha-logo.webp", w: 419.23, h: 81.57 };

/** Order is the order of the left list and of the folders. */
export const PROJECTS: Project[] = [
  {
    slug: "zeiss-vision-center",
    name: "Zeiss Vision Center",
    subtitle: "E Commerce Shoot 2026",
    logo: disha,
    cta: 3736.43,
    blocks: layout,
  },
  {
    slug: "rare-by-rani",
    name: "Rare By Rani",
    subtitle: "Product Shoot & Owner Portfolio",
    logo: { src: "/img/projects/rare-logo.svg", w: 167.99, h: 73.29 },
    cta: 2724.3,
    blocks: rare,
  },
  {
    slug: "disha-eye-hospitals",
    name: "Disha Eye Hospitals",
    subtitle: "Voice of Sight - Documentary",
    logo: { src: "/img/projects/disha-eye-logo.svg", w: 149.66, h: 79.81 },
    cta: 2723 + OPTIX_DY,
    blocks: eye,
  },
  {
    slug: "itc",
    name: "ITC",
    subtitle: "4 Year Anniversary of Avartana",
    logo: { src: "/img/projects/itc-logo.svg", w: 255.07, h: 79.65 },
    cta: 1435.43,
    blocks: itc,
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
