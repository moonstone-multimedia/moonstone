import type { Metadata } from "next";
import Link from "next/link";
import { AboutCta } from "@/components/about-cta";
import { CTA_FOOTER_GAP, CTA_H } from "@/lib/cta";
import { duskOnWhite } from "@/lib/dusk";
import { u } from "@/lib/lenis";

// Shown for any unknown URL (and a project slug that does not exist). Not indexable; Next sends the 404 status itself.
export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: false } };

const link = "transition-colors duration-200 hover:text-crimson";
// design px: the "Back to home" box starts here, so the page ends 60 px under it like every other page
const BOX_TOP = 700;

/** Same dusk glow, centred display type and grey box as Contact, the legal pages and the end of About. The footer comes from the root layout. */
export default function NotFound() {
  return (
    <main
      className="relative overflow-hidden bg-white text-white"
      style={{ minHeight: "100svh" }}
    >
      <div aria-hidden className="absolute inset-x-0 top-0 max-lg:hidden" style={{ height: u(1018.4), backgroundImage: duskOnWhite }} />

      <section className="relative text-center max-lg:bg-[linear-gradient(to_bottom,#0a0a0a_0%,#0c3046_35%,#024064_75%,#0f4c75_100%)] max-lg:px-5 max-lg:pb-12 max-lg:pt-[104px] md:max-lg:px-10 lg:h-[var(--h)]" style={{ "--h": u(BOX_TOP + CTA_H + CTA_FOOTER_GAP), paddingTop: u(190) } as React.CSSProperties}>
        <p className="max-lg:text-[96px]! max-lg:leading-none! md:max-lg:text-[160px]!" style={{ fontSize: u(200), lineHeight: 1 }} aria-hidden>
          404
        </p>
        <h1 className="max-lg:mt-4! max-lg:text-[32px]! max-lg:leading-10! md:max-lg:text-5xl!" style={{ marginTop: u(20), fontSize: u(60), lineHeight: u(70) }}>
          We can’t <em className="font-medium">find</em> that page.
        </h1>
        <p className="mx-auto max-lg:mt-4! max-lg:w-full! max-lg:max-w-[560px] max-lg:text-sm! max-lg:leading-6!" style={{ marginTop: u(24), width: u(560), fontSize: u(16), lineHeight: u(27) }}>
          The link may be broken, or the page may have moved. Head back home, or{" "}
          <Link href="/contact" className={`underline underline-offset-4 ${link}`}>
            tell us
          </Link>{" "}
          what you were looking for.
        </p>
      </section>

      <AboutCta top={BOX_TOP} href="/">
        Back to <em className="font-medium text-crimson">home</em>.
      </AboutCta>
    </main>
  );
}
