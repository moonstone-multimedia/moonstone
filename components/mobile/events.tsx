import { AboutCta } from "@/components/about-cta";
import { EventsHero } from "@/components/events-hero";
import { IpBlock } from "@/components/mobile/ip-block";
import { UpcomingMobile } from "@/components/mobile/upcoming";
import { IPS } from "@/lib/ips";
import { SHOW_UPCOMING } from "@/lib/events";

/** Events & IP for phones and tablets: the hero with EVENTS, the upcoming event, the four IPs and the CTA. */
export function EventsMobile() {
  return (
    <div className="bg-white text-black lg:hidden">
      <div style={{ "--u": "calc(100vw / 1440)" } as React.CSSProperties}>
        <EventsHero />
      </div>
      {SHOW_UPCOMING && <UpcomingMobile showAll={false} />}
      {IPS.map((ip, i) => (
        <IpBlock key={ip.key} ip={ip} i={i} />
      ))}
      <AboutCta />
    </div>
  );
}
