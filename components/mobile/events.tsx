import { AboutCta } from "@/components/about-cta";
import { LoopVideo } from "@/components/loop-video";
import { UpcomingMobile } from "@/components/mobile/upcoming";
import { IPS, type Ip } from "@/lib/ips";

const GREY = "#878787";

function IpBlock({ ip, i }: { ip: Ip; i: number }) {
  const [, , lw, lh] = ip.logo;
  const eta = ip.logoFile === "eta";
  return (
    <section className={`px-5 py-12 md:px-10 ${i % 2 === 0 ? "bg-[#f4f5f4]" : "bg-white"}`}>
      <div className={`mx-auto flex max-w-[860px] flex-col items-center gap-6 text-center md:items-center md:gap-12 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
        <div className="relative size-[250px] shrink-0 overflow-hidden rounded-full md:size-[300px]">
          <LoopVideo name="ip-photo" className="absolute inset-0 size-full object-cover" />
        </div>
        <div className="flex flex-col items-center">
          {eta ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src="/img/events/eta-dashed.png" alt={ip.logoAlt} className="h-auto w-[240px]" />
          ) : (
            <div
              role="img"
              aria-label={ip.logoAlt}
              className="w-[190px] max-w-full"
              style={{
                aspectRatio: `${lw} / ${lh}`,
                backgroundColor: GREY,
                maskImage: `url(/img/events/${ip.logoFile}-grey.svg)`,
                WebkitMaskImage: `url(/img/events/${ip.logoFile}-grey.svg)`,
                maskSize: "100% 100%",
                WebkitMaskSize: "100% 100%",
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat",
              }}
            />
          )}
          <div className="mt-6 grid gap-5 text-sm font-light leading-6 text-[#4f4f4f] md:text-base">
            {ip.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Events & IP for phones and tablets: the hero with EVENTS, the upcoming event, the four IPs and the CTA. */
export function EventsMobile() {
  return (
    <div className="bg-white text-black lg:hidden">
      <section data-hero className="relative h-svh overflow-hidden bg-ink text-white">
        <LoopVideo name="hero" priority className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
          <p className="text-sm font-light md:text-xl">Where creative concepts turn into cultural experiences.</p>
          <p aria-hidden className="mt-3 text-[19vw] font-bold leading-none tracking-tight md:text-[16vw]">
            EVENTS
          </p>
        </div>
      </section>
      <UpcomingMobile showAll={false} />
      {IPS.map((ip, i) => (
        <IpBlock key={ip.key} ip={ip} i={i} />
      ))}
      <AboutCta />
    </div>
  );
}
