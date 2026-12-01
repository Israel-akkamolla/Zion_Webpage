import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

/** Number that counts up the first time it scrolls into view. */
export default function Counter({ to, from = 0, duration = 1.6, prefix = "", suffix = "", className = "" }: {
  to: number; from?: number; duration?: number; prefix?: string; suffix?: string; className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? to : from);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(from, to, { duration, ease: [0.22, 1, 0.36, 1], onUpdate: (x) => setV(Math.round(x)) });
    return () => controls.stop();
  }, [inView, reduce, from, to, duration]);

  return <span ref={ref} className={`tabular-nums ${className}`}>{prefix}{v}{suffix}</span>;
}
