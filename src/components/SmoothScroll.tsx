import { useEffect } from "react";
import Lenis from "lenis";

let instance: Lenis | null = null;

/** Lock / unlock page scrolling (used by the mobile menu). */
export const lockScroll = () => { instance?.stop(); document.body.style.overflow = "hidden"; };
export const unlockScroll = () => { instance?.start(); document.body.style.overflow = ""; };

/**
 * Apple-style inertial scrolling. Also makes every in-page link (#mobility, #ads …)
 * glide to its section. Turned off automatically for people who prefer reduced motion.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    instance = lenis;

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const hash = a.getAttribute("href") ?? "";
      if (hash.length < 2) return;
      const el = document.querySelector<HTMLElement>(hash);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: hash === "#top" ? 0 : -68, duration: 1.5 });
      history.replaceState(null, "", hash);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(raf);
      lenis.destroy();
      instance = null;
    };
  }, []);
  return null;
}
