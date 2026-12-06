import Image from "next/image";
import Link from "next/link";
import { AboutCta } from "@/components/about-cta";
import { HeroCaption } from "@/components/mobile/hero-caption";
import { LoopVideo } from "@/components/loop-video";
import { OLINDO } from "@/lib/events";

const STATS = ["25+ Artists Collaborated With", "50+ Projects Delivered", "15+ Brands Worked With", "10+ Live Experiences Produced"];

const STUDIOS = [
  { title: "Moonstone*d", text: "A creative agency building brands through strategy and design.", href: "/moonstoned", photo: "/img/card-moonstoned-color.png" },
  { title: "Moonstone Multimedia", text: "An independent record label and production house shaping stories.", href: "/about", photo: "/img/card-multimedia-color.png" },
  { title: "Moonstone Events & IP", text: "Representing and supporting independent artists across India.", href: "/events", photo: "/img/card-artists-color.png" },
];

/** Home for phones and tablets (Figma "Homepage / Mobile"): hero, upcoming event, statement, studios, horizon. The desktop page keeps its pinned moon. */
export function HomeMobile() {
  return (
    <div className="lg:hidden">
      <section data-hero className="relative h-[min(520px,100svh)] overflow-hidden bg-ink md:h-[min(640px,100svh)]">
        <LoopVideo name="hero" priority className="absolute inset-0 size-full object-cover" />
        <HeroCaption />
      </section>

      <section className="bg-white px-5 pb-12 pt-10 text-center text-black">
        <h2 className="text-[36px] font-light leading-[44px] md:text-[56px] md:leading-[64px]">UPCOMING</h2>
        <Link href="/events" className="mt-3.5 inline-flex min-h-11 items-center border border-black px-5 py-3 text-base font-light">
          VIEW ALL
        </Link>

        <article className="mx-auto mt-6 max-w-[560px] overflow-hidden rounded-xl bg-black text-left text-white">
          <div className="relative h-[141px] md:h-[220px]">
            <Image src={OLINDO.poster} alt={`${OLINDO.title} ${OLINDO.subtitle} poster`} fill sizes="(min-width: 768px) 560px, 350px" className="object-cover object-top" />
          </div>
          <div className="p-4 pb-5 md:p-6">
            <p className="text-2xl font-light leading-7">
              {OLINDO.title}
              <br />
              {OLINDO.subtitle}
            </p>
            <p className="mt-4 text-xs font-light leading-5 opacity-70 md:text-sm">
              {OLINDO.date}
              <br />
              {OLINDO.time}
              <br />
              {OLINDO.venue}
            </p>
            <Link href={`/events/${OLINDO.slug}`} className="mt-5 inline-flex min-h-11 items-center rounded-full bg-white px-7 text-sm text-black">
              VIEW MORE
            </Link>
          </div>
        </article>
      </section>

      <section className="bg-white px-5 pb-8 text-black md:px-10">
        <p className="max-w-[520px] text-sm font-light leading-6 opacity-80 md:text-base">
          Our ambition is to build a creative institution where music and cinema grow together, each informing and enriching the other.
        </p>
        <p className="mt-6 text-[28px] font-light leading-9 md:text-[40px] md:leading-[52px]">
          Through original music, independent live experiences, audiovisual storytelling, and interdisciplinary collaborations, we’re building a platform where these sounds can meet, evolve, and travel beyond their geographical origins.
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/waves.svg" alt="" className="mt-8 block h-auto w-full" />
        <div className="marquee mt-5 overflow-hidden text-xs font-light md:text-sm" aria-hidden>
          <div className="flex w-max gap-12 whitespace-nowrap pr-12">
            {[...STATS, ...STATS].map((s, i) => (
              <span key={i}>{s}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-4 bg-white px-5 pb-10 md:grid-cols-3 md:px-10">
        {STUDIOS.map((c) => (
          <Link key={c.title} href={c.href} className="group relative block aspect-[3/4] overflow-hidden rounded-3xl bg-ink text-white md:aspect-[3/5]">
            <Image src={c.photo} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5 pt-16">
              <strong className="block text-xl font-medium">{c.title}</strong>
              <span className="mt-1 block text-sm font-light leading-5">{c.text}</span>
            </span>
          </Link>
        ))}
      </section>

      {/* the horizon: dusk fading from white into the night, the hills at the bottom */}
      <section aria-hidden className="relative h-[min(110vw,560px)] overflow-hidden bg-white" style={{ backgroundImage: "linear-gradient(to bottom, #fff 0%, #c0cfd8 14%, #81a0b2 28%, #41708b 44%, #024064 60%, #0c3046 74%, #141611 90%)" }}>
        <div className="absolute inset-x-0 bottom-0 h-[67vw] max-h-[420px] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/hills-1.jpg"
            alt=""
            className="absolute left-1/2 max-w-none -translate-x-1/2"
            style={{ width: "170%", top: "-9vw", maskImage: "linear-gradient(to bottom, transparent, #000 35%)", WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 35%)" }}
          />
        </div>
      </section>

      <AboutCta />
    </div>
  );
}
