import Reveal from "../components/Reveal";
import SplitHeading from "../components/SplitHeading";
import TransitLine from "../components/TransitLine";

export default function OneBrand() {
  return (
    <section id="about" data-rail="light" className="bg-white py-24 sm:py-36">
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="max-w-4xl">
          <Reveal><p className="eyebrow text-zion-deep">About Zion</p></Reveal>
          <SplitHeading className="d-xl mt-5" lines={["Drivers. Passengers.", { text: "Then brands.", accent: true }]} />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-xl text-xl leading-snug text-body">Better fares for passengers. Better earnings for drivers. A smarter mobility ecosystem.</p>
          </Reveal>
        </div>

        <Reveal className="mt-20">
          <TransitLine
            stations={[
              { label: "Drivers", sub: "Pay one flat monthly subscription and keep the full fare from every ride." },
              { label: "Passengers", sub: "Book affordable rides. The interchange where Zion's two sides meet." },
              { label: "Advertisers", sub: "Joining later, once the ride network is ready.", hollow: true },
            ]}
            segments={[
              { tone: "red", caption: "Today · Connecting drivers and passengers" },
              { tone: "future", caption: "Next · Bringing brands in" },
            ]}
          />
        </Reveal>
        <Reveal><p className="mt-14 max-w-xl border-t-2 border-ink pt-5 text-lg text-body">We're building the ride-hailing marketplace first. In-auto advertising comes after, and only when there are enough autos and riders to make it worthwhile.</p></Reveal>
      </div>
    </section>
  );
}
