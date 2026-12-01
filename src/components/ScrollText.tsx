import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

function Word({ w, range, p }: { w: string; range: [number, number]; p: MotionValue<number> }) {
  const opacity = useTransform(p, range, [0.14, 1]);
  return <motion.span style={{ opacity }}>{w}</motion.span>;
}

/** A statement that "fills in" word by word as you scroll past it. */
export default function ScrollText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.88", "end 0.5"] });
  const words = text.split(" ");

  if (reduce) return <p className={className}>{text}</p>;
  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          <Word w={w} p={scrollYProgress} range={[i / words.length, Math.min(1, (i + 1.6) / words.length)]} />
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
