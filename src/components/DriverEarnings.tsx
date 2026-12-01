import { motion, useReducedMotion } from "framer-motion";
import Counter from "./Counter";
import { DRIVER_SUBSCRIPTION_PRICE } from "../config";

const RIDES = [
  { l: "Short ride", w: 34 },
  { l: "Medium ride", w: 66 },
  { l: "Long ride", w: 100 },
];
const CUT = 24; // share of each fare taken as commission, for illustration only

/**
 * Commission vs. subscription, drawn without real numbers.
 * Top: a share of every fare is taken. Bottom: drivers keep the whole fare and pay one flat monthly fee.
 */
export default function DriverEarnings() {
  const reduce = useReducedMotion();
  const grow = (i: number) => ({
    initial: reduce ? false : { scaleX: 0 },
    whileInView: { scaleX: 1 },
    viewport: { once: true, margin: "0px 0px -15% 0px" } as const,
    transition: { duration: 0.9, delay: 0.12 * i, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <div>
      <p className="font-heading text-[clamp(5rem,13vw,8.5rem)] font-bold leading-none tracking-[-0.05em] text-white">
        <Counter to={100} duration={1.8} suffix="%" />
      </p>
      <p className="mt-2 max-w-xs text-lg text-white/85">of every fare stays with the driver.</p>

      <div className="mt-10 space-y-9">
        <div role="img" aria-label="With a commission model, a share of every fare goes to the platform, and it grows as the fare grows.">
          <p className="font-heading text-lg font-bold tracking-tight">Commission on every ride</p>
          <p className="text-sm text-white/75">A share of each fare goes to the platform.</p>
          <div className="mt-4 space-y-3">
            {RIDES.map((r, i) => (
              <div key={r.l} className="grid grid-cols-[88px_1fr] items-center gap-4">
                <span className="text-xs text-white/75">{r.l}</span>
                <motion.div {...grow(i)} className="flex h-4 origin-left" style={{ width: `${r.w}%` }}>
                  <span className="h-full bg-white/70" style={{ width: `${100 - CUT}%` }} />
                  <span className="h-full bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.35)_0_3px,transparent_3px_6px)]" style={{ width: `${CUT}%` }} />
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        <div role="img" aria-label="With Zion, drivers keep the whole fare on every ride and pay one flat subscription each month.">
          <p className="font-heading text-lg font-bold tracking-tight text-[#ff7a85]">Zion: one flat monthly subscription</p>
          <p className="text-sm text-white/75">Drivers keep the whole fare. No commission on rides.</p>
          <div className="mt-4 space-y-3">
            {RIDES.map((r, i) => (
              <div key={r.l} className="grid grid-cols-[88px_1fr] items-center gap-4">
                <span className="text-xs text-white/75">{r.l}</span>
                <motion.div {...grow(i + 3)} className="h-4 origin-left bg-zion" style={{ width: `${r.w}%` }} />
              </div>
            ))}
          </div>
          <p className="mt-5 inline-flex items-center gap-3 border border-white/25 px-4 py-2.5 font-heading text-sm font-semibold">
            <span aria-hidden="true" className="h-2.5 w-2.5 bg-zion" />
            {DRIVER_SUBSCRIPTION_PRICE ? `${DRIVER_SUBSCRIPTION_PRICE} per month, fixed` : "One fixed fee per month"}
          </p>
        </div>

        <p className="text-xs text-white/70">Simple illustration of how each model works. Not real fares or fees.</p>
      </div>
    </div>
  );
}
