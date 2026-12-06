import { AboutCta } from "@/components/about-cta";
import { FolderScroller } from "@/components/mobile/folder-scroller";
import { MoonstonedHeader } from "@/components/moonstoned-header";
import { SERVICES } from "@/lib/moonstoned";

/** Moonstone*d for phones and tablets: the hero with the wordmark, the intro, the project folders, the services and the CTA. */
export function MoonstonedMobile() {
  return (
    <div className="bg-white text-black lg:hidden">
      <div style={{ "--u": "calc((min(100vw, 640px) - 40px) / 840)" } as React.CSSProperties}>
        <MoonstonedHeader />
      </div>

      <section className="px-5 py-8 md:px-10">
        <p className="max-w-[520px] text-sm font-light md:text-base">Moonstone*d is the marketing arm of Moonstone Multimedia.</p>
        <p className="mt-6 max-w-[640px] text-[28px] font-light leading-8 md:text-[40px] md:leading-[46px]">
          We believe that when a brand connects with sincerity, growth doesn’t need a push - it unfolds with quiet certainty.
        </p>
      </section>

      <FolderScroller />

      <section id="services" className="px-5 pb-16 pt-8 md:px-10">
        <h2 className="text-[36px] font-light leading-[44px] md:text-[56px] md:leading-[64px]">
          OUR
          <br />
          <em className="text-crimson">SERVICES</em>
        </h2>
        <ol className="mt-6 border-b border-black/30 md:grid md:grid-cols-2 md:gap-x-10">
          {SERVICES.map(([title, text], i) => (
            <li key={title} className="border-t border-black/30 py-5">
              <span className="text-xs font-light text-crimson">{i + 1}/</span>
              <h3 className="mt-2 text-[22px] font-light leading-7">{title}</h3>
              <p className="mt-2 text-sm font-light leading-5 text-black/70">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <AboutCta />
    </div>
  );
}
