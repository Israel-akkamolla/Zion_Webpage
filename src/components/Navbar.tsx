import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import Logo from "./Logo";
import { lockScroll, unlockScroll } from "./SmoothScroll";
import { APP_STORE_URL } from "../config";

export const NAV = [
  { label: "Mobility", href: "#mobility" },
  { label: "What's next", href: "#ads" },
  { label: "Our Vision", href: "#vision" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const CTA = APP_STORE_URL ? { label: "Get the app", href: APP_STORE_URL } : { label: "Join the waitlist", href: "#contact" };

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress, scrollY } = useScroll();

  // Highlight the section whose top has passed the middle of the screen.
  useEffect(() => {
    const ids = ["#top", "#mobility", "#ads", "#about", "#vision", "#hyderabad", "#contact"];
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = window.innerHeight / 2;
      let cur = "#top";
      ids.forEach((id) => {
        const el = document.querySelector(id);
        if (el && el.getBoundingClientRect().top <= mid) cur = id;
      });
      setActive(cur);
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

  useEffect(() => scrollY.on("change", (y) => setScrolled(y > 24)), [scrollY]);

  useEffect(() => {
    if (open) lockScroll(); else unlockScroll();
    return unlockScroll;
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${open ? "border-white/20 bg-ink" : scrolled ? "border-ink/10 bg-white/95 shadow-[0_8px_30px_-18px_rgba(0,0,0,0.35)] backdrop-blur-xl" : "border-transparent bg-white/70 backdrop-blur-md"}`}>
      <nav className="mx-auto flex h-[68px] max-w-[1180px] items-center justify-between px-6" aria-label="Main">
        <a href="#top" aria-label="ZION home" onClick={() => setOpen(false)}>
          <Logo className="h-7 w-auto text-[28px]" />
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href} className={`relative block py-1 font-heading text-sm font-semibold tracking-[0.02em] transition-colors hover:text-zion ${active === n.href ? "text-zion" : "text-ink"}`}>
                {n.label}
                {active === n.href && <motion.span layoutId="nav-underline" aria-hidden="true" className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-zion" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              </a>
            </li>
          ))}
          <li>
            <a href={CTA.href} className="group relative block overflow-hidden bg-zion px-5 py-2.5 font-heading text-sm font-semibold tracking-[0.02em] text-white">
              <span aria-hidden="true" className="absolute inset-0 translate-y-[101%] bg-ink transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0" />
              <span className="relative">{CTA.label}</span>
            </a>
          </li>
        </ul>
        <button className={`py-2 text-sm font-semibold tracking-[0.06em] md:hidden ${open ? "text-white" : "text-ink"}`} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </nav>
      {/* journey progress */}
      <motion.div aria-hidden="true" className="absolute inset-x-0 -bottom-px h-[3px] origin-left bg-zion" style={{ scaleX: scrollYProgress }} />
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="h-[calc(100vh-68px)] overflow-y-auto bg-ink md:hidden">
            <ul className="px-6 pt-4">
              {NAV.map((n, i) => (
                <motion.li key={n.href} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i + 0.08 }} className="border-b border-white/20">
                  <a href={n.href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-5 text-white">
                    <span className="font-heading text-sm font-semibold text-zion">0{i + 1}</span>
                    <span className="display text-5xl">{n.label}</span>
                  </a>
                </motion.li>
              ))}
              <li className="pt-8">
                <a href={CTA.href} onClick={() => setOpen(false)} className="block bg-zion py-4 text-center font-heading font-semibold tracking-[0.06em] text-white">{CTA.label}</a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}