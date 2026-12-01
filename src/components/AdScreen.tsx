import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const QR = [
  "111111101111111","100000101000001","101110100101101","101110101010101","101110100110101",
  "100000101001001","111111101010111","000000001101000","110101110010110","001011001101001",
  "111000101011100","000000001010011","111111100110101","100000101001110","101110101110010",
];

function Qr() {
  return (
    <div className="grid h-[62px] w-[62px] grid-cols-[repeat(15,1fr)] bg-white p-[3px]" aria-hidden="true">
      {QR.join("").split("").map((c, i) => <span key={i} className={c === "1" ? "bg-ink" : "bg-white"} />)}
    </div>
  );
}

const ADS = [
  { tag: "SAMPLE 1", line: "Your brand here.", bg: "bg-zion", fg: "text-white" },
  { tag: "SAMPLE 2", line: "Your offer here.", bg: "bg-white", fg: "text-ink" },
  { tag: "SAMPLE 3", line: "Your story here.", bg: "bg-[#2a2a2e]", fg: "text-white" },
];
const DURATION = 4000;

/* Buildings (x, width, height) for one 600px stretch of skyline, drawn twice so it can loop. */
const BUILDINGS = [[0,60,70],[70,44,110],[124,70,60],[204,50,96],[266,80,54],[356,46,120],[414,66,84],[490,52,64],[552,48,100]];
const LAMPS = [60, 220, 380];

function Skyline({ dx }: { dx: number }) {
  return (
    <g transform={`translate(${dx} 0)`}>
      {BUILDINGS.map(([x, w, h], i) => (
        <g key={i}>
          <rect x={x} y={262 - h} width={w} height={h} fill="#15151b" />
          <rect x={x + 8} y={262 - h + 12} width="5" height="5" fill="#ffcf7a" opacity="0.55" />
          <rect x={x + w - 14} y={262 - h + 30} width="5" height="5" fill="#ffcf7a" opacity="0.35" />
        </g>
      ))}
    </g>
  );
}
function Lamps({ dx }: { dx: number }) {
  return (
    <g transform={`translate(${dx} 0)`}>
      {LAMPS.map((x) => (
        <g key={x}>
          <path d={`M${x} 264 V196 H${x + 16}`} stroke="#2c2c34" strokeWidth="3" fill="none" />
          <circle cx={x + 16} cy="200" r="16" fill="#ffd9a0" opacity="0.18" />
          <circle cx={x + 16} cy="200" r="5" fill="#ffe3b8" />
        </g>
      ))}
    </g>
  );
}
const drift = (to: number, dur: number) => (
  <animateTransform attributeName="transform" type="translate" from="0 0" to={`${to} 0`} dur={`${dur}s`} repeatCount="indefinite" />
);

/**
 * Concept illustration: the view from the passenger seat of an auto-rickshaw, with a digital
 * screen mounted on the back of the driver's seat. Everything on the screen is sample content.
 */
export default function AdScreen() {
  const [i, setI] = useState(0);
  const [still, setStill] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStill(reduce);
    if (reduce) return;
    const t = setInterval(() => setI((x) => (x + 1) % ADS.length), DURATION);
    return () => clearInterval(t);
  }, []);
  const ad = ADS[i];
  const WIN = "M268 110 Q500 86 732 110 L772 282 Q500 300 228 282 Z";

  return (
    <figure className="mx-auto w-full max-w-[1000px]">
      <motion.div
        initial={still ? false : { opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden ring-1 ring-white/15"
      >
        <svg viewBox="0 0 1000 640" className="block h-auto w-full" role="img" aria-label="Concept illustration of an auto-rickshaw interior seen from the passenger seat, with a digital advertising screen mounted on the back of the driver's seat. Sample content only.">
          <defs>
            <linearGradient id="roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2c2c33" /><stop offset="1" stopColor="#17171b" /></linearGradient>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#15151c" /><stop offset="0.6" stopColor="#3b2a33" /><stop offset="1" stopColor="#7a3d46" /></linearGradient>
            <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffffff" stopOpacity="0.2" /><stop offset="1" stopColor="#ffffff" stopOpacity="0" /></radialGradient>
            <clipPath id="win"><path d={WIN} /></clipPath>
          </defs>

          <rect width="1000" height="640" fill="#0e0e11" />

          {/* roof + ribs + dome light */}
          <path d="M0 0H1000V150C820 92 180 92 0 150Z" fill="url(#roof)" />
          <path d="M0 150C180 92 820 92 1000 150" stroke="#3a3a42" strokeWidth="3" fill="none" />
          <path d="M0 100C200 56 800 56 1000 100" stroke="#2e2e35" strokeWidth="2" fill="none" />
          <rect x="455" y="40" width="90" height="14" rx="7" fill="#3d3d46" />

          {/* windshield: the road ahead at dusk */}
          <g clipPath="url(#win)">
            <rect x="200" y="80" width="600" height="230" fill="url(#sky)" />
            <g>{!still && drift(-600, 60)}<Skyline dx={0} /><Skyline dx={600} /></g>
            <rect x="200" y="262" width="600" height="50" fill="#0c0c0f" />
            <g stroke="#2b2b32" strokeWidth="3" strokeDasharray="26 22">
              <path d="M200 288 H800" />
            </g>
            <g>{!still && drift(-480, 7)}<Lamps dx={0} /><Lamps dx={480} /></g>
          </g>
          <path d={WIN} fill="none" stroke="#34343c" strokeWidth="8" strokeLinejoin="round" />

          {/* side panels + red grab handles */}
          <path d="M0 150C90 120 190 110 268 110L228 282L205 640H0Z" fill="#131317" />
          <path d="M1000 150C910 120 810 110 732 110L772 282L795 640H1000Z" fill="#131317" />
          <rect x="108" y="250" width="14" height="230" rx="7" fill="#e32636" />
          <rect x="878" y="250" width="14" height="230" rx="7" fill="#e32636" />
          <rect x="100" y="262" width="30" height="10" rx="3" fill="#2c2c33" />
          <rect x="100" y="458" width="30" height="10" rx="3" fill="#2c2c33" />
          <rect x="870" y="262" width="30" height="10" rx="3" fill="#2c2c33" />
          <rect x="870" y="458" width="30" height="10" rx="3" fill="#2c2c33" />

          {/* handlebar, mirror, driver silhouette */}
          <path d="M330 298Q500 274 670 298" stroke="#3b3b44" strokeWidth="10" strokeLinecap="round" fill="none" />
          <circle cx="330" cy="298" r="9" fill="#2a2a31" /><circle cx="670" cy="298" r="9" fill="#2a2a31" />
          <path d="M316 292L304 250" stroke="#3b3b44" strokeWidth="4" strokeLinecap="round" />
          <rect x="290" y="232" width="30" height="20" rx="6" fill="#26262c" />
          <circle cx="500" cy="212" r="36" fill="#09090b" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
          <path d="M404 306Q404 256 500 250Q596 256 596 306Z" fill="#09090b" stroke="rgba(255,255,255,0.06)" strokeWidth="2" />

          {/* seat back + screen, gently bobbing like a moving auto */}
          <g>
            {!still && <animateTransform attributeName="transform" type="translate" values="0 0;0 -2;0 0;0 1.5;0 0" dur="2.4s" repeatCount="indefinite" />}
            <path d="M296 660V352Q296 304 346 304H654Q704 304 704 352V660Z" fill="#1c1c21" stroke="#2a2a31" strokeWidth="2" />
            <rect x="318" y="322" width="364" height="270" rx="26" fill="#232329" />
            <rect x="328" y="332" width="344" height="250" rx="20" fill="none" stroke="#34343b" strokeWidth="2" strokeDasharray="4 7" />

            {/* mount + bezel */}
            <rect x="382" y="522" width="14" height="26" fill="#34343c" /><rect x="604" y="522" width="14" height="26" fill="#34343c" />
            <rect x="338" y="338" width="324" height="190" rx="8" fill="#050506" stroke="#3a3a42" strokeWidth="2" />
            <circle cx="500" cy="536" r="3.5" fill="#e32636">{!still && <animate attributeName="opacity" values="1;0.2;1" dur="2s" repeatCount="indefinite" />}</circle>

            {/* the screen */}
            <foreignObject x="346" y="346" width="308" height="174">
              <div style={{ width: 308, height: 174 }} className="relative overflow-hidden bg-white text-ink">
                <div className="flex items-center justify-between bg-ink px-3 py-[5px] font-heading text-[8px] font-semibold tracking-[0.16em] text-white">
                  <span>CONCEPT PREVIEW</span><span>{ad.tag}</span>
                </div>
                <div className="grid h-[141px] grid-cols-[1.45fr_1fr]">
                  <AnimatePresence mode="wait">
                    <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className={`flex items-end p-4 ${ad.bg} ${ad.fg}`}>
                      <p className="display text-[30px]">{ad.line}</p>
                    </motion.div>
                  </AnimatePresence>
                  <div className="flex flex-col items-center justify-center gap-2 bg-paper p-2">
                    <Qr />
                    <p className="text-center font-heading text-[8px] font-semibold leading-tight tracking-wide">Scan to know more</p>
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 h-[4px] bg-sand">
                  <motion.div key={i} className="h-full bg-zion" initial={{ width: still ? "100%" : "0%" }} animate={{ width: "100%" }} transition={{ duration: DURATION / 1000, ease: "linear" }} />
                </div>
                {/* power-on fade */}
                <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black" initial={{ opacity: still ? 0 : 1 }} whileInView={{ opacity: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.8 }} />
              </div>
            </foreignObject>

            <text x="500" y="574" textAnchor="middle" fill="#e32636" fontFamily="Outfit Variable, Outfit, sans-serif" fontWeight="800" fontSize="26" letterSpacing="4">ZION</text>
          </g>

          {/* light spilling from the screen into the cabin */}
          <ellipse cx="500" cy="430" rx="470" ry="300" fill="url(#glow)" pointerEvents="none">
            {!still && <animate attributeName="opacity" values="0.55;1;0.55" dur="4s" repeatCount="indefinite" />}
          </ellipse>

          {/* passenger bench in the foreground */}
          <path d="M0 614Q500 572 1000 614V640H0Z" fill="#e32636" />
          <path d="M0 614Q500 572 1000 614" stroke="rgba(255,255,255,0.28)" strokeWidth="2" fill="none" />
        </svg>

        <span className="absolute left-4 top-4 bg-white px-3 py-1.5 font-heading text-[11px] font-semibold tracking-wider text-ink sm:left-6 sm:top-6">Concept · Not live yet</span>
      </motion.div>
      <figcaption className="mt-4 text-center text-xs text-[#b4b4bb]">Concept illustration: a screen mounted behind the driver's seat. Sample creatives only. Zion Ads is not available today.</figcaption>
    </figure>
  );
}
