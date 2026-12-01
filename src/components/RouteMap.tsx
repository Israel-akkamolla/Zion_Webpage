import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Counter from "./Counter";

const ROUTE = "M150 372 C 262 372 300 282 420 272 S 600 332 700 252 S 850 122 1040 112";

/**
 * Night-map hero visual. It starts as a rounded card and widens to full screen as you scroll.
 * Streets are schematic; route, fares and times are illustrative.
 */
export default function RouteMap() {
  const [still, setStill] = useState(false);
  useEffect(() => { setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);

  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.97", "start 0.2"] });
  const clipPath = useTransform(scrollYProgress, [0, 1], still ? ["inset(0px 0% round 0px)", "inset(0px 0% round 0px)"] : ["inset(0px 7% round 32px)", "inset(0px 0% round 0px)"]);

  return (
    <figure ref={ref} data-rail="dark">
      <motion.div style={{ clipPath }} className="relative aspect-[1200/470] overflow-hidden bg-ink lg:aspect-auto lg:h-[min(72vh,680px)]">
        <svg viewBox="0 0 1200 470" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" role="img" aria-label="Illustrative night map of a Hyderabad ride route from a pickup point to a drop point, with an auto fare and arrival time">
          {/* water */}
          <path d="M770 330 C 820 300 900 310 930 350 C 960 395 900 440 830 430 C 770 420 730 360 770 330 Z" fill="#14141a" />
          {/* streets */}
          <g stroke="#26262c" strokeWidth="1.5" fill="none">
            {[60, 140, 225, 310, 395].map((y) => <path key={y} d={`M0 ${y} L1200 ${y + 24}`} />)}
            {[90, 230, 380, 540, 690, 850, 990, 1110].map((x) => <path key={x} d={`M${x} 0 L${x + 50} 470`} />)}
          </g>
          <g stroke="#1b1b20" strokeWidth="10" fill="none" strokeLinecap="round">
            <path d="M0 430 C 200 380 380 400 520 340 S 820 200 1200 250" />
            <path d="M300 0 C 330 120 500 160 560 260 S 600 420 640 470" />
          </g>

          {/* route glow + route */}
          <motion.path d={ROUTE} fill="none" stroke="#e32636" strokeWidth="18" strokeLinecap="round" opacity="0.18" initial={{ pathLength: still ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.6, ease: [0.22, 1, 0.36, 1], delay: 0.5 }} />
          <motion.path d={ROUTE} fill="none" stroke="#e32636" strokeWidth="7" strokeLinecap="round" initial={{ pathLength: still ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1], delay: 0.4 }} />

          {/* moving car */}
          {!still && (
            <g>
              <circle r="18" fill="rgba(227,38,54,0.3)"><animate attributeName="r" values="12;22;12" dur="1.8s" repeatCount="indefinite" /></circle>
              <circle r="7" fill="#fff" />
              <animateMotion dur="11s" repeatCount="indefinite" path={ROUTE} rotate="0" />
            </g>
          )}

          {/* pins with pulse rings */}
          {!still && (
            <>
              <circle cx="150" cy="372" r="11" fill="none" stroke="#fff" strokeWidth="2"><animate attributeName="r" values="11;34" dur="2.4s" repeatCount="indefinite" /><animate attributeName="opacity" values="0.7;0" dur="2.4s" repeatCount="indefinite" /></circle>
              <circle cx="1040" cy="112" r="12" fill="none" stroke="#e32636" strokeWidth="2"><animate attributeName="r" values="12;38" dur="2.4s" begin="1.2s" repeatCount="indefinite" /><animate attributeName="opacity" values="0.8;0" dur="2.4s" begin="1.2s" repeatCount="indefinite" /></circle>
            </>
          )}
          <circle cx="150" cy="372" r="11" fill="#fff" stroke="#0a0a0a" strokeWidth="4" />
          <rect x="1028" y="100" width="24" height="24" fill="#e32636" stroke="#fff" strokeWidth="3" />
          <g className="max-sm:hidden">
            <text x="150" y="408" textAnchor="middle" fill="#fff" fontFamily="Outfit Variable, Outfit, sans-serif" fontWeight="600" fontSize="13" letterSpacing="2">PICKUP</text>
            <text x="1040" y="84" textAnchor="middle" fill="#fff" fontFamily="Outfit Variable, Outfit, sans-serif" fontWeight="600" fontSize="13" letterSpacing="2">DROP</text>
          </g>
        </svg>

        {/* fare card (desktop) */}
        <div className="absolute left-6 top-6 hidden w-[272px] border-l-[8px] border-zion bg-white p-5 text-ink sm:block lg:left-[8vw] lg:top-12">
          <p className="eyebrow text-body">Your fare, before you book</p>
          <div className="mt-3 flex items-end justify-between">
            <div>
              <p className="font-heading text-lg font-semibold leading-tight">Auto</p>
              <p className="text-sm text-body">Arrives in 4 min</p>
            </div>
            <p className="font-heading text-[2.6rem] font-bold leading-none tracking-tight">₹<Counter to={108} from={140} duration={2.2} /></p>
          </div>
          <p className="mt-3 text-xs text-body">Aim: below comparable fares on other apps.</p>
          <p className="mt-1 text-[11px] text-body/80">Illustrative route, fare and time · Hyderabad</p>
        </div>
      </motion.div>

      {/* fare card (phones) */}
      <div className="bg-ink px-5 pb-6 pt-1 text-white sm:hidden">
        <p className="eyebrow text-white/80">Your fare, before you book</p>
        <ul className="mt-3 flex flex-wrap gap-2 font-heading text-sm font-bold tracking-wide text-ink">
          <li className="border-l-4 border-zion bg-white px-3 py-2">Auto · 4 min · ₹108</li>
        </ul>
        <p className="mt-3 text-xs text-white/75">Illustrative route, fare and time · Hyderabad</p>
      </div>
    </figure>
  );
}
