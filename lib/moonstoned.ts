/** The eight services on the Moonstone*d page (Figma "Wireframe - 5"). */
export const SERVICES = [
  ["Brand Strategy & Positioning", "Define your purpose, values, and differentiators. Study customers and competitors to find gaps."],
  ["Brand Identity Development", "Create a clear visual language, maintain consistency that reflects brand values."],
  ["Product Styling and Visuals", "Define a clear visual direction through styling, photography, and video. Build a focused portfolio."],
  ["Digital Presence and E-Commerce", "Build a mobile friendly e commerce site with clear navigation, fast performance, and strong product pages."],
  ["Social Media Marketing", "Choose the right platforms, plan consistent content, and use influencers, ads, and video to reach defined audiences."],
  ["Performance Marketing and Ads", "Run targeted digital ads and track performance. Use data and testing to improve conversions."],
  ["Audience Outreach", "Use email and WhatsApp to nurture audiences through automated messages, invites, offers, and style tips."],
  ["Event and Pop-Up Management", "Plan pop ups and collaborations in key markets. Host invite only previews to build exclusivity."],
] as const;

/** Left edge (design px) of each project folder, 560 apart; the project order is PROJECTS in lib/projects.ts. */
export const FOLDERS = [13.65, 573.65, 1133.65, 1693.65, 2253.65];

/** Where each project's cover photo sits in its folder window, as Figma crops it (% of the 454.17 x 318.5 window). */
export const COVERS: Record<string, { w: number; h: number; l: number; t: number }> = {
  "zeiss-vision-center": { w: 158.09, h: 330.14, l: -28.05, t: -113.65 },
  "rare-by-rani": { w: 105.41, h: 100, l: -2.7, t: 0 },
  "disha-eye-hospitals": { w: 117.82, h: 102.85, l: -8.91, t: -1.68 },
  itc: { w: 99.96, h: 222.89, l: -0.06, t: -50.19 },
  "disha-optix-madhyamgram": { w: 105.41, h: 103.9, l: -2.92, t: -2 },
};
