import type { ReactNode } from "react";
import Reveal from "../components/Reveal";
import Button, { Arrow } from "../components/Button";
import Tilt from "../components/Tilt";
import ScrollText from "../components/ScrollText";

/** Boarding-pass style ticket: main body, perforation, stub. */
function Ticket({ dark, line, name, tagline, who, status, cta }: { dark?: boolean; line: string; name: string; tagline: string; who: string; status: string; cta: ReactNode }) {
  const notch = "absolute right-[68px] h-6 w-6 translate-x-1/2 rounded-full bg-paper";
  return (
    <article className={`relative flex h-full min-h-[460px] ${dark ? "bg-ink text-white" : "bg-white text-ink"}`}>
      <span aria-hidden="true" className={`${notch} -top-3`} />
      <span aria-hidden="true" className={`${notch} -bottom-3`} />
      <div className="flex flex-1 flex-col justify-between p-7 sm:p-10">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className={`px-2.5 py-1 font-heading text-[11px] font-semibold tracking-wider ${dark ? "bg-white/15 text-white" : "bg-zion text-white"}`}>{status}</span>
            <p className={`eyebrow ${dark ? "text-[#ff7a85]" : "text-zion-deep"}`}>{who}</p>
          </div>
          <h3 className="display mt-6 text-[clamp(2.6rem,5.2vw,4.4rem)]">{name}</h3>
          <p className={`mt-5 max-w-xs text-lg leading-snug ${dark ? "text-white/85" : "text-body"}`}>{tagline}</p>
        </div>
        <div className="mt-10">{cta}</div>
      </div>
      <div className={`flex w-[68px] shrink-0 flex-col items-center justify-between border-l-2 border-dashed py-7 ${dark ? "border-white/35" : "border-ink/30"}`}>
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-zion font-heading text-xl font-extrabold text-white" aria-hidden="true">{line}</span>
        <span className="eyebrow [writing-mode:vertical-rl]">Zion · One journey</span>
      </div>
    </article>
  );
}

export default function Intro() {
  return (
    <section data-rail="light" className="bg-paper py-24 sm:py-36">
      <div className="mx-auto max-w-[1180px] px-6">
        <ScrollText
          className="display max-w-5xl text-[clamp(2.2rem,5.6vw,4.9rem)]"
          text="Zion makes rides cheaper for passengers and fairer for drivers. Then it gives brands a new way to reach people on the move."
        />
        <Reveal className="mt-8">
          <p className="max-w-xl text-xl text-body">We're starting with rides. Advertising is a later chapter, once the ride network is strong.</p>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <Reveal className="h-full">
            <Tilt className="h-full">
              <Ticket line="M" status="Building now" who="Passengers and drivers" name="Zion Mobility"
                tagline="Affordable rides for passengers. Subscription-based earnings for drivers."
                cta={<Button href="#mobility" variant="ink">See how it works <Arrow /></Button>} />
            </Tilt>
          </Reveal>
          <Reveal delay={0.1} className="h-full">
            <Tilt className="h-full">
              <Ticket dark line="A" status="Planned next" who="Brands" name="Zion Ads"
                tagline="A future network of screens inside participating autos, once Zion has a large fleet on the road."
                cta={<Button href="#ads" variant="red">See what's next <Arrow /></Button>} />
            </Tilt>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
