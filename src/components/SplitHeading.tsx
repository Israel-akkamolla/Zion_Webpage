import { motion, useReducedMotion } from "framer-motion";
import type { ElementType } from "react";

export type Line = string | { text: string; accent?: boolean };

type Props = {
  lines: Line[];
  as?: "h1" | "h2" | "h3";
  className?: string;
  /** Seconds before the first word starts. */
  delay?: number;
  /** Play on page load (hero) instead of when scrolled into view. */
  immediate?: boolean;
};

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Headline whose words rise out of an invisible mask, one after another.
 * Screen readers get the full sentence through aria-label.
 */
export default function SplitHeading({ lines, as = "h2", className = "", delay = 0, immediate = false }: Props) {
  const reduce = useReducedMotion();
  const Tag = as as ElementType;
  const label = lines.map((l) => (typeof l === "string" ? l : l.text)).join(" ");
  let n = 0;

  return (
    <Tag aria-label={label} className={`display ${className}`}>
      {lines.map((l, li) => {
        const text = typeof l === "string" ? l : l.text;
        const accent = typeof l !== "string" && l.accent;
        const words = text.split(" ");
        return (
          <span key={li} aria-hidden="true" className={`block ${accent ? "text-zion" : ""}`}>
            {words.map((w, wi) => {
              const d = delay + n++ * 0.07;
              const play = immediate ? { animate: { y: "0%" } } : { whileInView: { y: "0%" }, viewport: { once: true, margin: "0px 0px -12% 0px" } };
              return (
                <span key={wi}>
                  <span className="inline-block overflow-hidden px-[0.05em] pb-[0.16em] -mx-[0.05em] -mb-[0.16em] align-bottom">
                    <motion.span
                      className="inline-block will-change-transform"
                      initial={reduce ? false : { y: "115%" }}
                      transition={{ duration: 0.95, delay: d, ease: EASE }}
                      {...play}
                    >
                      {w}
                    </motion.span>
                  </span>
                  {wi < words.length - 1 ? " " : ""}
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}
