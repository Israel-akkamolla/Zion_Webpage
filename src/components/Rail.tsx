import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const STOPS = [
  { id: "top", label: "Start" },
  { id: "mobility", label: "Mobility" },
  { id: "ads", label: "What's next" },
  { id: "about", label: "About" },
  { id: "vision", label: "Our vision" },
  { id: "hyderabad", label: "Hyderabad" },
  { id: "contact", label: "Contact" },
];
const RAIL_H = 300;

/**
 * Large screens: a slim route line on the left, one stop per section.
 * - Changes colour when it passes over a dark section (so it never disappears).
 * - Slides away before the footer (so it never overlaps it).
 */
export default function Rail() {
  const [active, setActive] = useState(0);
  const [tone, setTone] = useState<"light" | "dark" | "red">("light");
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = window.innerHeight / 2;

      let cur = 0;
      STOPS.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= mid) cur = i;
      });
      setActive(cur);

      let t: "light" | "dark" | "red" = "light";
      document.querySelectorAll<HTMLElement>("[data-rail]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom >= mid) t = (el.dataset.rail as typeof t) ?? "light";
      });
      setTone(t);

      const footer = document.querySelector("footer");
      setHidden(!!footer && footer.getBoundingClientRect().top < mid + RAIL_H / 2 + 28);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Colours for each background the rail can pass over: white pages, black sections, the red section.
  const T = {
    light: { track: "bg-ink/20", line: "bg-zion", todo: "border-ink bg-white", done: "border-zion bg-zion", tip: "bg-ink text-white" },
    dark: { track: "bg-white/30", line: "bg-zion", todo: "border-white bg-transparent", done: "border-zion bg-zion", tip: "bg-white text-ink" },
    red: { track: "bg-white/40", line: "bg-white", todo: "border-white bg-transparent", done: "border-white bg-white", tip: "bg-ink text-white" },
  }[tone];

  return (
    <motion.nav
      aria-label="Page stops"
      animate={{ opacity: hidden ? 0 : 1, x: hidden ? -24 : 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      style={{ pointerEvents: hidden ? "none" : "auto" }}
      className="fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 min-[1360px]:block"
    >
      <div className="relative flex flex-col justify-between" style={{ height: RAIL_H }}>
        <span aria-hidden="true" className={`absolute left-[6px] top-0 h-full w-[2px] transition-colors duration-500 ${T.track}`} />
        <motion.span
          aria-hidden="true"
          className={`absolute left-[6px] top-0 h-full w-[2px] origin-top transition-colors duration-500 ${T.line}`}
          animate={{ scaleY: active / (STOPS.length - 1) }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
        {STOPS.map((s, i) => (
          <a key={s.id} href={`#${s.id}`} aria-label={s.label} aria-current={active === i ? "location" : undefined} className="group relative block h-[14px] w-[14px]">
            <span className={`absolute inset-0 rounded-full border-2 transition-all duration-300 ${i <= active ? T.done : T.todo} ${active === i ? "scale-[1.35]" : "group-hover:scale-125"}`} />
            <span className={`pointer-events-none absolute left-7 top-1/2 -translate-y-1/2 whitespace-nowrap px-2.5 py-1 font-heading text-xs font-semibold tracking-wide opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 ${T.tip}`}>
              {s.label}
            </span>
          </a>
        ))}
      </div>
    </motion.nav>
  );
}
