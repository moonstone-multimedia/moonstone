import Image from "next/image";
import { AboutCta } from "@/components/about-cta";
import { LoopVideo } from "@/components/loop-video";
import { AboutCaption } from "@/components/about-caption";
import { ITEMS } from "@/lib/about-items";
import { TEAM } from "@/lib/team";

/** About for phones and tablets: the photo header, the story, The Ideal and The Intent, the team and the CTA. The pinned scenes of the desktop page are plain stacks here. */
export function AboutMobile({ copy }: { copy: React.ReactNode }) {
  return (
    <div className="lg:hidden">
      <section data-hero className="relative h-svh overflow-hidden bg-ink" style={{ "--u": "calc((min(100vw, 640px) - 40px) / 680)" } as React.CSSProperties}>
        <LoopVideo name="about-header" priority className="absolute inset-0 size-full object-cover" />
        <AboutCaption />
      </section>

      <section className="bg-white px-5 pb-16 pt-8 text-black md:px-10">
        <div className="mx-auto max-w-[680px] space-y-4 text-base font-light leading-7 [&_p]:text-pretty">{copy}</div>
      </section>

      <section className="px-5 pb-12 pt-6 text-white md:px-10" style={{ backgroundImage: "linear-gradient(to bottom, #fff 0%, #5e869d 30%, #014064 70%, #151f28 100%)" }}>
        <div className="mx-auto grid max-w-[680px] gap-4 md:grid-cols-2">
          {ITEMS.map((it) => (
            <article key={it.key} className="rounded-2xl bg-[#0b1a26]/85 p-5">
              <h2 className="text-[28px] font-light leading-9">{it.title}</h2>
              <p className="mt-3 text-sm font-light leading-6 text-white/85">{it.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#151f28] px-5 pb-6 pt-10 text-center text-white md:px-10">
        <h2 className="text-[32px] font-light leading-10">The Team</h2>
        <div aria-hidden className="relative mx-auto mt-8 h-[260px] w-[200px] md:h-[320px] md:w-[250px]">
          {TEAM.slice(0, 3).map((m, i) => (
            <Image
              key={m.name}
              src={m.photo}
              alt=""
              width={374}
              height={469}
              className="absolute inset-0 size-full rounded-xl object-cover shadow-lg"
              style={{ transform: `rotate(${(i - 1) * 7}deg) translateX(${(i - 1) * 14}px)`, zIndex: i === 1 ? 2 : 1 }}
            />
          ))}
        </div>
      </section>

      <section
        className="px-5 pb-28 pt-8 text-white md:px-10"
        style={{ backgroundImage: "linear-gradient(to bottom, #151f28 0%, #024064 55%, #517c95 85%, #fff 100%)" }}
        aria-label="The team in more detail"
      >
        <ol className="mx-auto grid max-w-[900px] gap-4 md:grid-cols-2">
          {TEAM.map((m) => (
            <li key={m.name} className="rounded-2xl bg-[#0b1a26]/85 p-5">
              <div className="flex items-center gap-4">
                <Image src={m.photo} alt={m.name} width={184} height={230} className="h-[116px] w-[92px] shrink-0 rounded-lg object-cover" />
                <h3 className="text-[22px] leading-7">
                  <span className="block font-medium">{m.name}</span>
                  <span className="mt-1 block text-sm font-light text-white/70">{m.role}</span>
                </h3>
              </div>
              <div className="mt-4 space-y-3 text-sm font-light leading-6 text-white/85">
                {m.bio.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <AboutCta />
    </div>
  );
}
