import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { eventLd, eventPage, metadataFor, pageGraph } from "@/lib/seo";
import Image from "next/image";
import { DesktopOnly } from "@/components/desktop-only";
import { AboutCta } from "@/components/about-cta";
import { StickyText } from "@/components/sticky-text";
import { ctaEnd } from "@/lib/cta";
import { duskOnWhite } from "@/lib/dusk";
import { OLINDO } from "@/lib/events";
import { u } from "@/lib/lenis";

export const metadata: Metadata = metadataFor(eventPage(OLINDO), { imageSize: [1200, 1500] });

const BIO = (
  <>
    <p>
          Based out of Kolkata, OLINDO is the brainchild of Tilang Sengupta and Neil. After a successful run together in college
          competitions the duo continued with a shared obsession; a desire to make music that hit home.
        </p>
    <p style={{ marginTop: "1lh" }}>
          The band will be actively filming a live music video during the concert. The opening set will be performed by fellow
          campus-circuit act, <em className="font-medium">Solstice</em>.
        </p>
    <p style={{ marginTop: "1lh" }}>
          {OLINDO.date}
          <br />
          {OLINDO.time}
          <br />
          {OLINDO.venue}
        </p>
  </>
);

// Figma "Events & IP Detail" (1440 x 2125): the poster, the event text, the ticket button, the CTA, then the footer from the layout.
export default function Page() {
  return (
    <main className="relative overflow-hidden bg-white text-black max-lg:h-auto!" style={{ height: u(ctaEnd(1167.42)) }}>
      <JsonLd data={pageGraph(eventPage(OLINDO), [eventLd(OLINDO)])} />
      <DesktopOnly>
      <div aria-hidden className="absolute inset-x-0 top-0" style={{ height: u(1018.4), backgroundImage: duskOnWhite }} />

      <Image
        src={OLINDO.poster}
        alt={`${OLINDO.title} ${OLINDO.subtitle} poster`}
        width={1200}
        height={1500}
        priority
        data-poster
        className="absolute"
        style={{ left: u(60), top: u(217.44), width: u(679.975), height: u(849.968) }}
      />

      <div data-stick className="absolute whitespace-nowrap text-white" style={{ left: u(822.82), top: u(217.44) }}>
        <h1 style={{ fontSize: u(60), lineHeight: u(40) }}>{OLINDO.title}</h1>
        <p style={{ fontSize: u(34), lineHeight: u(40) }}>{OLINDO.subtitle}</p>
      </div>

      <div
        data-stick
        className="absolute text-[#4f4f4f] mix-blend-difference"
        style={{ left: u(822.82), top: u(397.44), width: u(432.742), fontSize: u(16) }}
      >
        {BIO}
      </div>

      <a
        href={OLINDO.ticketUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-stick
        className="absolute border border-black transition-colors duration-300 ease-out hover:border-crimson hover:bg-crimson hover:text-white"
        style={{ left: u(822.82), top: u(726.44), padding: u(20), fontSize: u(16) }}
      >
        <span className="block" style={{ textBox: "trim-both cap alphabetic" } as React.CSSProperties}>
          CLICK HERE FOR TICKETS
        </span>
      </a>

      <StickyText />

      <AboutCta top={1167.42} />
      </DesktopOnly>

      {/* phone and tablet (Figma "Events & IP Detail / Mobile"): title and poster on the dusk, then the text, the ticket button and the CTA */}
      <div className="lg:hidden">
        <section className="px-5 pb-10 pt-[104px] text-white md:px-10" style={{ backgroundImage: "linear-gradient(to bottom, #0a0a0a 0%, #0c3046 30%, #024064 70%, #1c5f85 100%)" }}>
          <div className="mx-auto max-w-[560px]">
            <h1 className="text-[40px] font-light leading-[48px]">{OLINDO.title}</h1>
            <p className="mt-1 text-xl font-light">{OLINDO.subtitle}</p>
            <Image src={OLINDO.poster} alt={`${OLINDO.title} ${OLINDO.subtitle} poster`} width={1200} height={1500} priority className="mt-8 block h-auto w-full" />
          </div>
        </section>
        <section className="mx-auto max-w-[560px] px-5 py-8 text-base font-light leading-6 text-[#4f4f4f] md:px-0 [&_p+p]:mt-6">
          {BIO}
          <a
            href={OLINDO.ticketUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-11 items-center border border-black px-5 py-3 text-base text-black"
          >
            CLICK HERE FOR TICKETS
          </a>
        </section>
        <AboutCta />
      </div>
    </main>
  );
}
