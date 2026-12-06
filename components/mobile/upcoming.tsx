import Image from "next/image";
import Link from "next/link";
import { OLINDO } from "@/lib/events";

/** "UPCOMING" and the event card, as in the mobile frames (Home has VIEW ALL, Events does not). */
export function UpcomingMobile({ showAll = true }: { showAll?: boolean }) {
  return (
      <section className="bg-white px-5 pb-12 pt-10 text-center text-black">
        <h2 className="text-[36px] font-light leading-[44px] md:text-[56px] md:leading-[64px]">UPCOMING</h2>
        {showAll && (
          <Link href="/events" className="mt-3.5 inline-flex min-h-11 items-center border border-black px-5 py-3 text-base font-light">
            VIEW ALL
          </Link>
        )}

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
  );
}
