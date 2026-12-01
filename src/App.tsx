import { useEffect, useState } from "react";
import SmoothScroll from "./components/SmoothScroll";
import Navbar from "./components/Navbar";
import Rail from "./components/Rail";
import Footer from "./components/Footer";
import Marquee from "./components/Marquee";

import Hero from "./sections/Hero";
import Intro from "./sections/Intro";
import Mobility from "./sections/Mobility";
import Ads from "./sections/Ads";
import OneBrand from "./sections/OneBrand";
import Vision from "./sections/Vision";
import Hyderabad from "./sections/Hyderabad";
import FinalCta from "./sections/FinalCta";

import LegalPage from "./pages/LegalPage";
import { LEGAL_PAGES } from "./content/legal";

/** Current "#something" in the address bar, kept in sync when it changes. */
function useHash() {
  const [hash, setHash] = useState(() => window.location.hash.slice(1));
  useEffect(() => {
    const onChange = () => setHash(window.location.hash.slice(1));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return hash;
}

export default function App() {
  const hash = useHash();
  // If the address ends with #privacypolicy (etc.) show that page, otherwise show the home page.
  const legal = LEGAL_PAGES.find((p) => p.id === hash);

  // After switching between pages, land in the right place.
  useEffect(() => {
    if (legal) { window.scrollTo(0, 0); return; }
    const id = hash && hash !== "top" ? hash : null;
    if (!id) { window.scrollTo(0, 0); return; }
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, [hash, legal]);

  return (
    <>
      <SmoothScroll />
      <Navbar />

      {legal ? (
        <LegalPage page={legal} />
      ) : (
        <>
          <Rail />
          <main>
            <Hero />
            <Marquee />
            <Intro />
            <Mobility />
            <Ads />
            <OneBrand />
            <Vision />
            <Hyderabad />
            <FinalCta />
          </main>
        </>
      )}

      <Footer />
    </>
  );
}