import { AboutCta } from "@/components/about-cta";
import { HowOrbit } from "@/components/mobile/how-orbit";
import { HowPoints } from "@/components/mobile/how-points";

/** How We Work for phones and tablets: the locked four-step moon, the four points down a crimson line, the closing line over the dusk and the CTA. */
export function HowMobile() {
  return (
    <div className="bg-ink text-white lg:hidden">
      <HowOrbit />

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
