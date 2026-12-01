import Reveal from "../components/Reveal";
import SplitHeading from "../components/SplitHeading";
import TransitLine from "../components/TransitLine";

export default function Vision() {
  return (
    <section id="vision" data-rail="light" className="bg-paper py-24 sm:py-36">
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="max-w-4xl">
          <Reveal><p className="eyebrow text-zion-deep">Our Vision</p></Reveal>
          <SplitHeading className="d-xl mt-5" lines={["We see more in every journey."]} />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-xl text-xl leading-snug text-body">A mobility platform that treats passengers and drivers fairly, and in time, a network that lets brands reach people on the move.</p>
          </Reveal>
        </div>

        <Reveal className="mt-20">
          <TransitLine
            stations={[
              { label: "Launch", sub: "Ride-hailing with lower fares and subscription-based driver earnings." },
              { label: "Grow", sub: "More drivers, more riders and more autos on the Zion network." },
              { label: "Advertise", sub: "Screens inside participating autos. A future possibility.", hollow: true },
            ]}
            segments={[
              { tone: "red", caption: "Now" },
              { tone: "future", caption: "Later" },
            ]}
          />
        </Reveal>
        <Reveal><p className="mt-14 max-w-xl border-t-2 border-ink pt-5 text-sm text-body">Concept roadmap. Dashed stops are future plans, not services Zion operates today.</p></Reveal>
      </div>
    </section>
  );
}
