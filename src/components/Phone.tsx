import { AnimatePresence, motion } from "framer-motion";
import Counter from "./Counter";

export type PhoneStep = 0 | 1 | 2;

const EASE = [0.22, 1, 0.36, 1] as const;
const screen = {
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -14 },
  transition: { duration: 0.32, ease: EASE },
};

/** Phone with a simple ride-booking UI. Fare and times are sample values for illustration only. */
export default function Phone({ step }: { step: PhoneStep }) {
  return (
    <div className="float-y mx-auto w-[280px] rounded-[40px] bg-ink p-[10px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55)] sm:w-[300px]" role="group" aria-label="Zion app preview, sample screens">
      <div className="relative h-[560px] overflow-hidden rounded-[34px] bg-white text-ink sm:h-[600px]">
        <div className="mx-auto mt-2 h-5 w-24 rounded-full bg-ink" />
        <div className="px-5 pt-5">
          <p className="font-heading text-xl font-extrabold tracking-tight text-zion">ZION</p>

          <AnimatePresence mode="wait">
            <motion.div key={step} {...screen}>
              {step === 0 && (
                <div>
                  <h4 className="mt-6 text-2xl font-bold tracking-tight">Where to?</h4>
                  <div className="mt-5 space-y-2.5">
                    <div className="flex items-center gap-3 rounded-xl bg-paper px-4 py-3.5 text-sm"><span className="h-2.5 w-2.5 rounded-full bg-ink" /> Pickup point</div>
                    <div className="flex items-center gap-3 rounded-xl bg-paper px-4 py-3.5 text-sm"><span className="h-2.5 w-2.5 bg-zion" /> Drop point</div>
                  </div>
                  <div className="mt-5 rounded-xl bg-ink px-4 py-3.5 text-center font-heading text-sm font-semibold text-white">See ride options</div>
                  <MapArt />
                </div>
              )}

              {step === 1 && (
                <div>
                  <h4 className="mt-6 text-2xl font-bold tracking-tight">Choose a ride</h4>
                  <p className="mt-1 text-xs text-body">Fare and arrival time, before you book.</p>
                  <ul className="mt-5 space-y-3">
                    <li className="flex items-center justify-between rounded-2xl bg-ink px-4 py-4 text-white">
                      <span>
                        <span className="block font-heading text-base font-semibold">Auto</span>
                        <span className="block text-xs text-white/80">Arrives in 4 min</span>
                      </span>
                      <span className="font-heading text-2xl font-bold">₹<Counter to={108} from={140} duration={1.2} /></span>
                    </li>
                    <li className="flex items-center justify-between rounded-2xl bg-paper px-4 py-4 text-ink/60">
                      <span>
                        <span className="block font-heading text-base font-semibold">Cab</span>
                        <span className="block text-xs">More ride types to come</span>
                      </span>
                      <span className="rounded-full bg-sand px-2.5 py-1 font-heading text-[11px] font-semibold text-ink/70">Soon</span>
                    </li>
                  </ul>
                  <div className="mt-5 rounded-xl bg-zion px-4 py-3.5 text-center font-heading text-sm font-semibold text-white">Book Auto</div>
                  <p className="mt-4 text-center text-[11px] text-body">Sample fare, shown for illustration.</p>
                </div>
              )}

              {step === 2 && (
                <div>
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.1 }} className="mt-8 flex h-14 w-14 items-center justify-center rounded-full bg-zion text-white">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.45, delay: 0.35 }} />
                    </svg>
                  </motion.div>
                  <h4 className="mt-5 text-2xl font-bold tracking-tight">Ride confirmed</h4>
                  <p className="mt-1 text-sm text-body">Your auto is on the way.</p>

                  <div className="relative mt-5 h-6" aria-hidden="true">
                    <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-sand" />
                    <motion.span className="absolute left-0 top-1/2 h-[3px] -translate-y-1/2 bg-zion" initial={{ width: "0%" }} animate={{ width: "72%" }} transition={{ duration: 2, ease: EASE, delay: 0.5 }} />
                    <motion.span className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-zion bg-white" initial={{ left: "0%" }} animate={{ left: "72%" }} transition={{ duration: 2, ease: EASE, delay: 0.5 }} />
                    <span className="absolute right-0 top-1/2 h-3 w-3 -translate-y-1/2 bg-ink" />
                  </div>

                  <dl className="mt-5 divide-y divide-line rounded-2xl bg-paper px-4 text-sm">
                    <div className="flex justify-between py-3.5"><dt className="text-body">Ride</dt><dd className="font-semibold">Auto</dd></div>
                    <div className="flex justify-between py-3.5"><dt className="text-body">Arrives in</dt><dd className="font-semibold">4 min</dd></div>
                    <div className="flex justify-between py-3.5"><dt className="text-body">Fare</dt><dd className="font-semibold">₹108</dd></div>
                  </dl>
                  <p className="mt-4 text-center text-[11px] text-body">Sample screen, shown for illustration.</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function MapArt() {
  const route = "M50 118 L92 76 L134 94 L196 54";
  return (
    <svg viewBox="0 0 240 150" className="mt-6 w-full rounded-2xl" aria-hidden="true">
      <rect width="240" height="150" fill="#f5f5f7" />
      <path d="M0 110 L90 70 L140 90 L240 30" stroke="#d2d2d8" strokeWidth="12" fill="none" />
      <path d="M40 150 L100 60 L110 0" stroke="#e6e6ea" strokeWidth="8" fill="none" />
      <motion.path d={route} stroke="#e32636" strokeWidth="3.5" fill="none" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.3, delay: 0.3, ease: EASE }} />
      <circle cx="50" cy="118" r="6" fill="#111" />
      <rect x="190" y="48" width="12" height="12" fill="#e32636" />
    </svg>
  );
}
