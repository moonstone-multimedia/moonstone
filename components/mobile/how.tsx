import { AboutCta } from "@/components/about-cta";
import { HowPoints } from "@/components/mobile/how-points";

/** How We Work for phones and tablets: the moon, the four points down a crimson line, the closing line over the dusk and the CTA. The desktop constellation stays locked on its own. */
export function HowMobile() {
  return (
    <div className="bg-ink text-white lg:hidden">
      <section className="flex flex-col items-center px-5 pb-12 pt-[104px]">
        <div aria-hidden className="relative size-[230px] overflow-hidden rounded-full shadow-[0_0_80px_8px_rgba(93,93,93,0.45)] md:size-[300px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/moon-bright.png" alt="" className="absolute left-0 top-0 h-full max-w-none rotate-180" style={{ aspectRatio: 1024 / 313 }} />
          <div className="absolute inset-0 bg-[rgba(10,10,10,0.35)]" />
        </div>
      </section>

      <HowPoints />

      <p
        className="px-5 pb-16 pt-24 text-center text-2xl font-light leading-8 md:text-[32px] md:leading-[44px]"
        style={{ backgroundImage: "linear-gradient(to bottom, #0a0a0a 0%, #0c3046 18%, #024064 40%, #41708b 70%, #81a0b2 100%)" }}
      >
        Different minds, disciplines, and perspectives.
        <br />
        <em>One shared drive to make things that matter.</em>
      </p>
      <AboutCta />
    </div>
  );
}
