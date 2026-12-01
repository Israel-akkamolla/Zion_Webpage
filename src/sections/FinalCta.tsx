import Reveal from "../components/Reveal";
import SplitHeading from "../components/SplitHeading";
import { FOUNDER, WAITLIST } from "../config";

// Each row opens the matching Google Form in a new tab.
const PATHS = [
  { n: "01", t: "Ride with Zion", d: "For passengers. Join the rider waitlist.", href: WAITLIST.riders },
  { n: "02", t: "Drive with Zion", d: "For auto drivers. Join the driver waitlist.", href: WAITLIST.drivers },
  { n: "03", t: "Partner with us", d: "For brands interested in what's next. Join the advertiser list.", href: WAITLIST.advertisers },
];

export default function FinalCta() {
  return (
    <section id="contact" data-rail="light" className="bg-white py-24 sm:py-36">
      <div className="mx-auto max-w-[1180px] px-6">
        <SplitHeading className="d-hero" lines={["Let's move", { text: "forward.", accent: true }]} />
        <Reveal delay={0.1}>
          <p className="mt-8 max-w-lg text-xl leading-snug text-body">Join the waitlist and we'll let you know when Zion launches in your city.</p>
        </Reveal>

        <div className="mt-16 border-t-2 border-ink">
          {PATHS.map((p, i) => (
            <Reveal key={p.t} delay={i * 0.06}>
              <a href={p.href} target="_blank" rel="noopener noreferrer" className="group relative flex items-center gap-5 overflow-hidden border-b-2 border-ink py-7 transition-colors duration-500 hover:text-white sm:gap-8 sm:px-4">
                <span aria-hidden="true" className="absolute inset-0 origin-left scale-x-0 bg-ink transition-transform duration-[600ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100" />
                <span className="relative font-heading text-sm font-semibold text-zion">{p.n}</span>
                <span className="relative flex-1">
                  <span className="display block text-4xl sm:text-6xl">{p.t}</span>
                  <span className="mt-1 block text-body transition-colors duration-500 group-hover:text-white/80">{p.d}</span>
                </span>
                <span className="relative text-3xl transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-2 sm:text-5xl" aria-hidden="true">↗</span>
              </a>
            </Reveal>
          ))}
        </div>

        {/* Contact */}
        <Reveal className="mt-24">
          <div className="grid gap-10 md:grid-cols-[1fr_1.1fr] md:items-center">
            <div>
              <p className="eyebrow text-zion-deep">Get in touch</p>
              <h3 className="display d-md mt-4">Questions or partnerships?</h3>
              <p className="mt-4 max-w-sm text-lg text-body">Reach out directly. We read everything.</p>
            </div>
            <div className="border-2 border-ink p-7 sm:p-9">
              <p className="font-heading text-2xl font-bold tracking-tight">{FOUNDER.name}</p>
              <p className="mt-1 text-body">{FOUNDER.role}</p>
              <ul className="mt-6 space-y-3 text-lg">
                <li><a href={`tel:${FOUNDER.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-zion">{FOUNDER.phone}</a></li>
                <li><a href={`mailto:${FOUNDER.email}`} className="break-all transition-colors hover:text-zion">{FOUNDER.email}</a></li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}