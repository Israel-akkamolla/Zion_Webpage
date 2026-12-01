import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Button, { Arrow } from "../components/Button";
import RouteMap from "../components/RouteMap";
import SplitHeading from "../components/SplitHeading";

export default function Hero() {
  const reduce = useReducedMotion();
  // Pixel-based (not progress-based) so the headline is exactly 100% at the top of the page.
  const { scrollY } = useScroll();
  const textY = useTransform(scrollY, [0, 900], [0, reduce ? 0 : -90]);
  const textOpacity = useTransform(scrollY, [0, 650], [1, reduce ? 1 : 0.15]);

  const rise = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay: d, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="top" data-rail="light" className="bg-white pt-[68px]">
      <motion.div style={{ y: textY, opacity: textOpacity }} className="mx-auto max-w-[1180px] px-6 pt-12 sm:pt-16">
        <motion.p {...rise(0)} className="eyebrow flex items-center gap-3">
          <span className="pulse-dot h-2.5 w-2.5 bg-zion" aria-hidden="true" />
          Ride-hailing, built differently · Starting in Hyderabad
        </motion.p>
        <SplitHeading as="h1" immediate delay={0.15} className="d-hero mt-6" lines={["Move smarter.", { text: "Choose better.", accent: true }]} />
        <motion.div {...rise(0.85)} className="mt-10 grid items-end gap-8 md:grid-cols-[1fr_auto]">
          <p className="max-w-xl text-xl leading-snug text-body">
            Zion is a ride-hailing platform with lower fares for passengers, and a flat monthly subscription for auto drivers instead of commission on every ride.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="#mobility" variant="ink">How Zion works <Arrow /></Button>
            <Button href="#ads" variant="outline">See what's next</Button>
          </div>
        </motion.div>
      </motion.div>

      <motion.div {...rise(1.05)} className="mt-14">
        <RouteMap />
      </motion.div>
    </section>
  );
}
