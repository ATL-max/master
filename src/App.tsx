import { useEffect, useState } from "react";

import { About } from "@/components/About";
import { Calculator } from "@/components/Calculator";
import { Contact } from "@/components/Contact";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header, MobileBar } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { NfcSection } from "@/components/NfcSection";
import { PrintSection } from "@/components/PrintSection";
import { Services } from "@/components/Services";
import { Works } from "@/components/Works";
import { DEFAULT_STATE, stateForServices, type ServiceKey } from "@/data/pricing";

export default function App() {
  const [calcState, setCalcState] = useState(DEFAULT_STATE);
  const [order, setOrder] = useState<{ text: string } | null>(null);
  const pickService = (key: ServiceKey) => setCalcState(stateForServices([key]));
  const handleOrder = (text: string) => setOrder({ text });

  // A direct link can reach the static HTML before React has mounted the sections.
  useEffect(() => {
    const { hash } = window.location;
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled && window.scrollY === 0 && window.location.hash === hash) {
        target.scrollIntoView({ behavior: "instant" });
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#services">
        Перейти к услугам
      </a>
      <Header />
      <main>
        <Hero />
        <Services onPick={pickService} onOrder={handleOrder} />
        <NfcSection onPick={pickService} />
        <PrintSection onOrder={handleOrder} />
        <Works onWantSame={({ calcKeys, preset }) => setCalcState(stateForServices(calcKeys, preset))} />
        <About />
        <Calculator state={calcState} onChange={setCalcState} onOrder={handleOrder} />
        <Faq />
        <Contact order={order} />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
