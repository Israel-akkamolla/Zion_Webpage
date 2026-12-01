import { useRef } from "react";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";

const ITEMS = [
  "Lower fares for passengers",
  "Drivers keep 100% of every fare",
  "One flat monthly subscription",
  "No commission on rides",
  "Autos first",
  "Starting in Hyderabad",
];

const BASE_SPEED = 3.2; // percent of one copy per second

/** Scrolling value-prop strip. It speeds up (and reverses) with your scroll. */
export default function Marquee() {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const dir = useRef(1);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const boost = useTransform(velocity, [-2000, 0, 2000], [-4, 0, 4], { clamp: false });
  const transform = useTransform(x, (v) => `translate3d(${v}%,0,0)`);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const b = boost.get();
    if (b < -0.05) dir.current = -1;
    else if (b > 0.05) dir.current = 1;
    const step = BASE_SPEED * (delta / 1000) * (1 + Math.abs(b) * 2) * dir.current;
    let next = x.get() - step;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    x.set(next);
  });

  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {ITEMS.map((t) => (
        <li key={t} className="flex items-center whitespace-nowrap font-heading text-xl font-semibold tracking-tight sm:text-2xl">
          <span className="px-8 sm:px-10">{t}</span>
          <span aria-hidden="true" className="h-2.5 w-2.5 bg-zion" />
        </li>
      ))}
    </ul>
  );

  return (
    <div data-rail="dark" className="overflow-hidden bg-ink py-6 text-white sm:py-7" role="region" aria-label="What Zion offers">
      {reduce ? (
        <div className="mx-auto flex max-w-[1180px] flex-wrap gap-y-3 px-6">{row(false)}</div>
      ) : (
        <motion.div style={{ transform }} className="flex w-max will-change-transform">
          {row(false)}
          {row(true)}
        </motion.div>
      )}
    </div>
  );
}
