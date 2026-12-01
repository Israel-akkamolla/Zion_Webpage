import { motion, useReducedMotion } from "framer-motion";
import Reveal from "../components/Reveal";
import SplitHeading from "../components/SplitHeading";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Line drawing that traces itself when scrolled into view. */
function Charminar() {
  const reduce = useReducedMotion();
  const draw = (i: number) => ({
    initial: reduce ? false : { pathLength: 0 },
    whileInView: { pathLength: 1 },
    viewport: { once: true, margin: "0px 0px -10% 0px" } as const,
    transition: { duration: 1.4, delay: 0.1 * i, ease: EASE },
  });
  return (
    <svg viewBox="0 0 400 260" className="mx-auto w-full max-w-[400px]" fill="none" stroke="#0a0a0a" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" role="img" aria-label="Line drawing of the Charminar, Hyderabad">
      <motion.path d="M20 250 H380" {...draw(0)} />
      <motion.path d="M60 250 V130 H340 V250" {...draw(1)} />
      <motion.path d="M50 130 H350 M70 110 H330 V130 M70 110 V130" {...draw(2)} />
      {[70, 110, 290, 330].map((x, i) => (
        <g key={x}>
          <motion.path d={`M${x - 9} 110 V30 H${x + 9} V110`} {...draw(3 + i)} />
          <motion.path d={`M${x - 12} 30 H${x + 12}`} {...draw(3 + i)} />
          <motion.path d={`M${x - 8} 24 C${x - 8} 8 ${x + 8} 8 ${x + 8} 24 Z`} {...draw(4 + i)} />
          <motion.path d={`M${x} 8 V0`} {...draw(4 + i)} />
        </g>
      ))}
      <motion.path d="M150 110 C150 90 170 84 180 96 M250 110 C250 90 230 84 220 96" {...draw(5)} />
      <motion.path d="M160 250 V190 A40 40 0 0 1 240 190 V250" {...draw(6)} />
      <motion.path d="M84 250 V200 A16 16 0 0 1 116 200 V250 M284 250 V200 A16 16 0 0 1 316 200 V250" {...draw(7)} />
    </svg>
  );
}

export default function Hyderabad() {
  return (
    <section id="hyderabad" data-rail="red" className="bg-zion py-24 text-white sm:py-36">
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="grid items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <Reveal><p className="eyebrow">Launching in Hyderabad</p></Reveal>
            <SplitHeading className="d-xl mt-5" lines={["Starting in", "Hyderabad."]} />
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-lg text-2xl font-medium leading-snug">Building a better everyday mobility experience, one journey at a time.</p>

              {/* station sign */}
              <div className="mt-12 max-w-lg border-4 border-white bg-ink p-6 sm:p-8">
                <p className="eyebrow text-white/80">First stop</p>
                <p className="display mt-2 text-5xl sm:text-6xl">Hyderabad</p>
                <div className="mt-5 flex flex-wrap items-center gap-3 font-heading text-sm font-semibold tracking-wide">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-zion text-white" aria-hidden="true">R</span>Rides, first
                  <span className="ml-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white" aria-hidden="true">A</span><span className="text-white/80">Ads, later</span>
                </div>
                <p className="mt-6 border-t border-white/30 pt-5 text-lg font-medium"><span className="pulse-dot mr-3 inline-block h-2.5 w-2.5 bg-zion align-middle" aria-hidden="true" />Launch details will be shared soon.</p>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1}><Charminar /></Reveal>
        </div>
      </div>
    </section>
  );
}
