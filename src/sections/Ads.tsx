import Reveal from "../components/Reveal";
import SplitHeading from "../components/SplitHeading";
import AdScreen from "../components/AdScreen";
import TransitLine from "../components/TransitLine";

const BENEFITS = [
  { t: "In-auto visibility", d: "Ads would play on screens inside participating autos, in front of riders during their journey." },
  { t: "Campaign reporting", d: "Advertisers would get play reports and performance insights." },
  { t: "QR-based engagement", d: "Riders could scan a QR code to learn more, where it's set up." },
  { t: "Helps keep rides affordable", d: "Over time, advertising income could help fund lower fares and driver incentives." },
];

export default function Ads() {
  return (
    <section id="ads" data-rail="dark" className="bg-ink py-24 text-white sm:py-36">
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="max-w-4xl">
          <Reveal>
            <p className="flex flex-wrap items-center gap-3">
              <span className="bg-white px-2.5 py-1 font-heading text-[11px] font-semibold tracking-wider text-ink">Future vision</span>
              <span className="eyebrow text-[#ff7a85]">Zion Ads · What we're building next</span>
            </p>
          </Reveal>
          <SplitHeading className="d-xl mt-5" lines={["Next stop:", { text: "every journey has an audience.", accent: true }]} />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-xl text-xl leading-snug text-white/85">
              Once Zion has a large network of active autos, we plan to add digital screens inside participating vehicles, so local businesses and brands can reach riders. This is our future vision. It isn't available today.
            </p>
          </Reveal>
        </div>

        <div className="mt-20"><AdScreen /></div>

        <Reveal className="mt-24">
          <div className="text-white [&_.text-body]:text-white/80">
            <TransitLine
              stations={[
                { label: "Brands", sub: "Would run campaigns with Zion." },
                { label: "Screens", sub: "Ads would appear on screens in participating autos." },
                { label: "Passengers", sub: "Riders would see them during their journey." },
              ]}
              segments={[{ tone: "red" }, { tone: "red" }]}
            />
          </div>
        </Reveal>

        <div className="mt-28 bg-white p-8 text-ink sm:p-14">
          <SplitHeading as="h3" className="d-lg max-w-3xl" lines={["What advertisers could get."]} />
          <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((b, i) => (
              <Reveal key={b.t} delay={i * 0.08}>
                <div className="border-t-4 border-zion pt-5">
                  <h4 className="font-heading text-xl font-bold leading-tight tracking-tight">{b.t}</h4>
                  <p className="mt-2 text-body">{b.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-12 border-t-2 border-ink pt-4 text-sm text-body">All of this describes a future plan. Zion is not currently running advertising campaigns or screens.</p>
        </div>
      </div>
    </section>
  );
}
