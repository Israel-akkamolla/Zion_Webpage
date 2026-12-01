import { useEffect, useRef, useState } from "react";
import Reveal from "../components/Reveal";
import SplitHeading from "../components/SplitHeading";
import Phone, { type PhoneStep } from "../components/Phone";
import FareCompare from "../components/FareCompare";
import DriverEarnings from "../components/DriverEarnings";
import { DRIVER_SUBSCRIPTION_PRICE } from "../config";

const STEPS = [
  { title: "Open Zion.", text: "Tell us where you want to go." },
  { title: "Check your fare.", text: "See the fare and arrival time before you book." },
  { title: "Book your ride.", text: "Confirm, and your auto is on the way." },
];

export default function Mobility() {
  const [step, setStep] = useState<PhoneStep>(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  // On large screens the phone follows your scroll through the steps.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    let io: IntersectionObserver | undefined;
    const setup = () => {
      io?.disconnect();
      if (!mq.matches) return;
      io = new IntersectionObserver(
        (es) => es.forEach((e) => e.isIntersecting && setStep(Number((e.target as HTMLElement).dataset.i) as PhoneStep)),
        { rootMargin: "-40% 0px -40% 0px" }
      );
      refs.current.forEach((r) => r && io!.observe(r));
    };
    setup();
    mq.addEventListener("change", setup);
    return () => { io?.disconnect(); mq.removeEventListener("change", setup); };
  }, []);

  return (
    <section id="mobility" data-rail="light" className="bg-white py-24 sm:py-36">
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="max-w-4xl">
          <Reveal><p className="eyebrow text-zion-deep">Zion Mobility · Building now</p></Reveal>
          <SplitHeading className="d-xl mt-5" lines={["Your ride.", { text: "Your choice.", accent: true }]} />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-lg text-xl leading-snug text-body">Check your fare and arrival time before you book. Zion is designed to be one of the most affordable ways to get around.</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <ol>
              {STEPS.map((s, i) => (
                <li key={s.title} ref={(el) => { refs.current[i] = el; }} data-i={i} className="border-t-2 border-ink lg:flex lg:min-h-[44vh] lg:items-start">
                  <button onClick={() => setStep(i as PhoneStep)} aria-current={step === i} className={`flex w-full gap-6 py-8 text-left transition-opacity duration-300 ${step === i ? "opacity-100" : "opacity-45 hover:opacity-80"}`}>
                    <span className={`display text-6xl transition-colors duration-300 sm:text-7xl ${step === i ? "text-zion" : "text-ink"}`}>0{i + 1}</span>
                    <span className="pt-2">
                      <span className="block font-heading text-2xl font-bold leading-tight tracking-tight sm:text-3xl">{s.title}</span>
                      <span className="mt-2 block text-lg text-body">{s.text}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <p className="border-t-2 border-ink pt-4 text-sm text-body">Tap a step to preview the screen. Fare and times shown are samples.</p>
          </div>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Phone step={step} />
          </div>
        </div>

        {/* Passengers: lower fares */}
        <div className="mt-28 grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="eyebrow text-zion-deep">For passengers</p>
            <SplitHeading as="h3" className="d-lg mt-5" lines={["Lower fares, by design."]} />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md text-xl leading-snug text-body">Zion's pricing looks at comparable fares, distance, demand and what's fair for the driver, then aims to come in lower.</p>
            </Reveal>
          </div>
          <Reveal delay={0.1}><FareCompare /></Reveal>
        </div>

        {/* Drivers: subscription */}
        <div className="mt-28 bg-ink p-8 text-white sm:p-14">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <Reveal><p className="eyebrow text-[#ff7a85]">For drivers</p></Reveal>
              <SplitHeading as="h3" className="d-lg mt-5" lines={["A fairer deal for drivers."]} />
              <Reveal delay={0.1}>
                <p className="mt-7 max-w-lg text-xl leading-snug text-white/85">
                  Drivers join Zion with {DRIVER_SUBSCRIPTION_PRICE ? `a fixed monthly subscription of ${DRIVER_SUBSCRIPTION_PRICE}` : "a fixed monthly subscription"}. There is no commission on rides, so they keep the full fare from every trip.
                </p>
                <p className="mt-5 max-w-lg text-white/75">The subscription also gives drivers access to booking requests through the Zion platform, with the aim of more rides and better earnings.</p>
              </Reveal>
            </div>
            <Reveal delay={0.1}><DriverEarnings /></Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
