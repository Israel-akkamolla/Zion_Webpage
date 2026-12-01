import { motion, useReducedMotion } from "framer-motion";
import Counter from "./Counter";

const MAX = 120;
const ROWS = [
  { l: "Other app A", v: 120 },
  { l: "Other app B", v: 115 },
  { l: "Other app C", v: 110 },
  { l: "Zion", v: 108, zion: true },
];

/** Bars grow in when scrolled into view. Numbers are a made-up example, labelled as such. */
export default function FareCompare() {
  const reduce = useReducedMotion();
  return (
    <figure className="border-2 border-ink bg-white p-6 sm:p-10">
      <figcaption className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-heading text-lg font-bold tracking-tight">Same trip, different fares</span>
        <span className="bg-ink px-3 py-1 font-heading text-[11px] font-semibold tracking-wider text-white">Illustrative example</span>
      </figcaption>

      <div className="mt-8 space-y-4" role="img" aria-label="Example bar chart: three other apps at ₹120, ₹115 and ₹110, and Zion at ₹108. Illustrative only.">
        {ROWS.map((r, i) => (
          <div key={r.l} className="grid grid-cols-[88px_1fr_64px] items-center gap-4 sm:grid-cols-[120px_1fr_80px]">
            <span className={`font-heading text-sm ${r.zion ? "font-bold text-zion-deep" : "font-medium text-body"}`}>{r.l}</span>
            <div className="h-9 bg-paper sm:h-11">
              <motion.div
                className={`h-full origin-left ${r.zion ? "bg-zion" : "bg-ink/75"}`}
                style={{ width: `${(r.v / MAX) * 100}%` }}
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                transition={{ duration: 1, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <span className={`text-right font-heading font-bold ${r.zion ? "text-xl text-zion-deep sm:text-2xl" : "text-lg"}`}>₹<Counter to={r.v} from={Math.round(r.v * 0.6)} duration={1.2} /></span>
          </div>
        ))}
      </div>

      <p className="mt-7 max-w-xl text-body">Our goal is to price below comparable fares on other apps, while still leaving the driver with a fair fare. These numbers are an example, not real quotes.</p>
    </figure>
  );
}
