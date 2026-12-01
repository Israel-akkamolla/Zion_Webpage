import type { PointerEvent, ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

type Props = { href: string; children: ReactNode; variant?: "ink" | "red" | "white" | "outline" | "outlineLight"; className?: string };

// base = resting look · sweep = colour that wipes in on hover · hover = text colour after the wipe
const styles = {
  ink: { base: "bg-ink text-white", sweep: "bg-zion", hover: "" },
  red: { base: "bg-zion text-white", sweep: "bg-white", hover: "hover:text-ink" },
  white: { base: "bg-white text-ink", sweep: "bg-ink", hover: "hover:text-white" },
  outline: { base: "text-ink ring-2 ring-inset ring-ink", sweep: "bg-ink", hover: "hover:text-white" },
  outlineLight: { base: "text-white ring-2 ring-inset ring-white", sweep: "bg-white", hover: "hover:text-ink" },
};

/** Button with a colour wipe on hover and a light "magnetic" pull toward the cursor. */
export default function Button({ href, children, variant = "ink", className = "" }: Props) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(my, { stiffness: 220, damping: 16, mass: 0.4 });
  const s = styles[variant];

  const move = (e: PointerEvent<HTMLAnchorElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.22);
    my.set((e.clientY - (r.top + r.height / 2)) * 0.32);
  };
  const leave = () => { mx.set(0); my.set(0); };

  return (
    <motion.a
      href={href}
      style={{ x, y }}
      onPointerMove={move}
      onPointerLeave={leave}
      className={`group relative inline-flex items-center justify-center overflow-hidden px-7 py-4 font-heading text-[15px] font-semibold uppercase tracking-[0.08em] transition-colors duration-300 ${s.base} ${s.hover} ${className}`}
    >
      <span aria-hidden="true" className={`absolute inset-0 translate-y-[101%] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0 ${s.sweep}`} />
      <span className="relative z-10 inline-flex items-center gap-3">{children}</span>
    </motion.a>
  );
}

export const Arrow = () => <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>;
