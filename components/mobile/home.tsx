import { MoonMobile } from "@/components/mobile/moon";
import { HeroCaption } from "@/components/mobile/hero-caption";
import { LoopVideo } from "@/components/loop-video";
import { UpcomingMobile } from "@/components/mobile/upcoming";
import { SHOW_UPCOMING } from "@/lib/events";

const STATS = ["25+ Artists Collaborated With", "50+ Projects Delivered", "15+ Brands Worked With", "10+ Live Experiences Produced"];

/** Home for phones and tablets (Figma "Homepage / Mobile"): hero, upcoming event, statement, studios, horizon. The desktop page keeps its pinned moon. */
export function HomeMobile() {
  return (
    <div className="lg:hidden">
      <section data-hero className="relative h-svh overflow-hidden bg-ink">
        <LoopVideo name="hero" priority className="absolute inset-0 size-full object-cover" />
        <HeroCaption />
      </section>

      {SHOW_UPCOMING && <UpcomingMobile />}

      <section className="bg-white px-5 pb-8 pt-12 text-black md:px-10 md:pt-16">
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

      <MoonMobile />
    </div>
  );
}
