import { motion, useReducedMotion } from "framer-motion";
import Logo from "./Logo";
import { NAV } from "./Navbar";
import { SOCIAL_LINKS } from "../config";
import { LEGAL_PAGES } from "../content/legal";

export default function Footer() {
  const reduce = useReducedMotion();
  return (
    <footer data-rail="dark" className="relative overflow-hidden bg-ink text-white">
      <div className="relative z-10 mx-auto grid max-w-[1180px] gap-12 px-6 py-20 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo className="h-12 w-auto text-6xl" />
          <p className="mt-6 max-w-sm font-heading text-2xl font-medium leading-snug tracking-tight text-white/90">Better fares for passengers. Better earnings for drivers.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="space-y-3">
            {NAV.map((n) => (
              <li key={n.href}><a href={n.href} className="font-heading text-sm font-semibold tracking-[0.04em] text-white/85 transition hover:text-zion">{n.label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="text-white/85">
          <p className="font-heading font-semibold text-white">Zion</p>
          <ul className="mt-4 space-y-3" aria-label="Company and legal">
            {LEGAL_PAGES.map((p) => (
              <li key={p.id}><a href={`#${p.id}`} className="text-sm transition hover:text-zion">{p.label}</a></li>
            ))}
          </ul>
          {SOCIAL_LINKS.length > 0 && (
            <ul className="mt-4 space-y-2">
              {SOCIAL_LINKS.map((s) => (
                <li key={s.href}><a href={s.href} className="hover:text-white" rel="noopener noreferrer" target="_blank">{s.label}</a></li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* oversized wordmark rises into view */}
      <motion.p
        aria-hidden="true"
        initial={reduce ? false : { y: "40%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, margin: "0px 0px -5% 0px" }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none -mt-6 select-none text-center font-heading text-[26vw] font-extrabold leading-[0.78] tracking-[-0.06em] text-white/[0.05] sm:-mt-12"
      >
        ZION
      </motion.p>

      <motion.div
        aria-hidden="true"
        className="relative z-10 h-[6px] origin-left bg-zion"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="relative z-10 border-t border-white/15">
        <p className="mx-auto max-w-[1180px] px-6 py-6 text-sm text-white/70">© {new Date().getFullYear()} Zion. All rights reserved.</p>
      </div>
    </footer>
  );
}