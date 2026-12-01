import { motion, useReducedMotion, type Variants } from "framer-motion";

export type Station = { label: string; sub?: string; hollow?: boolean };
export type Segment = { tone: "red" | "ink" | "future"; caption?: string };

const EASE = [0.22, 1, 0.36, 1] as const;
const STEP = 0.55;

const dotV: Variants = {
  hidden: { scale: 0 },
  show: (i: number) => ({ scale: 1, transition: { type: "spring", stiffness: 320, damping: 16, delay: i * STEP } }),
};
const barHV: Variants = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  show: (i: number) => ({ clipPath: "inset(0 0% 0 0)", transition: { duration: 0.7, ease: EASE, delay: i * STEP + 0.3 } }),
};
const barVV: Variants = {
  hidden: { clipPath: "inset(0 0 100% 0)" },
  show: (i: number) => ({ clipPath: "inset(0 0 0% 0)", transition: { duration: 0.7, ease: EASE, delay: i * STEP + 0.3 } }),
};
const fadeV: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay: i * STEP + 0.15 } }),
};

const barH = { red: "bg-zion h-[8px]", ink: "bg-ink h-[8px]", future: "h-0 border-t-[5px] border-dashed border-[#9a9aa2]" };
const barV = { red: "bg-zion w-[8px]", ink: "bg-ink w-[8px]", future: "w-0 border-l-[5px] border-dashed border-[#9a9aa2]" };

/** A metro-style line: stations joined by coloured segments that draw themselves in. Horizontal on md+, vertical on phones. */
export default function TransitLine({ stations, segments }: { stations: Station[]; segments: Segment[] }) {
  const reduce = useReducedMotion();
  const n = stations.length;
  const dot = (s: Station) => `h-8 w-8 shrink-0 rounded-full border-[6px] ${s.hollow ? "border-[#9a9aa2] bg-white" : "border-ink bg-white"}`;
  const trigger = { initial: reduce ? "show" : "hidden", whileInView: "show", viewport: { once: true, margin: "0px 0px -15% 0px" } } as const;

  return (
    <>
      {/* desktop */}
      <motion.ol className="hidden md:grid" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }} {...trigger}>
        {stations.map((s, i) => (
          <li key={s.label} className="relative flex flex-col items-center pt-14">
            {i < n - 1 && (
              <>
                <motion.span aria-hidden="true" custom={i} variants={barHV} className={`absolute left-1/2 top-[72px] z-0 w-full -translate-y-1/2 ${barH[segments[i].tone]}`} />
                {segments[i].caption && (
                  <motion.span custom={i} variants={fadeV} className="absolute left-1/2 top-0 w-full px-6 text-center font-heading text-sm font-semibold tracking-[0.04em]">
                    {segments[i].caption}
                  </motion.span>
                )}
              </>
            )}
            <motion.span custom={i} variants={dotV} className={`relative z-10 ${dot(s)}`} />
            <motion.span custom={i} variants={fadeV} className="mt-5 text-center">
              <span className="display block text-3xl lg:text-4xl">{s.label}</span>
              {s.sub && <span className="mx-auto mt-2 block max-w-[220px] text-sm text-body">{s.sub}</span>}
            </motion.span>
          </li>
        ))}
      </motion.ol>

      {/* mobile */}
      <motion.ol className="md:hidden" {...trigger}>
        {stations.map((s, i) => (
          <li key={s.label} className="flex gap-6">
            <div className="flex flex-col items-center">
              <motion.span custom={i} variants={dotV} className={dot(s)} />
              {i < n - 1 && <motion.span aria-hidden="true" custom={i} variants={barVV} className={`min-h-[84px] flex-1 ${barV[segments[i].tone]}`} />}
            </div>
            <motion.div custom={i} variants={fadeV} className="pb-8">
              <p className="display text-3xl leading-none">{s.label}</p>
              {s.sub && <p className="mt-2 text-sm text-body">{s.sub}</p>}
              {i < n - 1 && segments[i].caption && <p className="mt-6 font-heading text-sm font-semibold tracking-[0.04em]">{segments[i].caption}</p>}
            </motion.div>
          </li>
        ))}
      </motion.ol>
    </>
  );
}
