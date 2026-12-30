import { useEffect, useState } from "react";

import { About } from "@/components/About";
import { Calculator } from "@/components/Calculator";
import { Contact } from "@/components/Contact";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header, MobileBar } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { LegalModal } from "@/components/LegalModal";
import { NfcSection } from "@/components/NfcSection";
import { PrintSection } from "@/components/PrintSection";
import { Services } from "@/components/Services";
import { Works } from "@/components/Works";
import type { LegalDocId } from "@/data/legal";
import { DEFAULT_STATE, stateForServices, type ServiceKey } from "@/data/pricing";

function legalFromHash(hash: string): LegalDocId | null {
  if (hash === "#policy") return "policy";
  if (hash === "#consent") return "consent";
  return null;
}

export default function App() {
  const [calcState, setCalcState] = useState(DEFAULT_STATE);
  const [order, setOrder] = useState<{ text: string } | null>(null);
  const [legalDoc, setLegalDoc] = useState<LegalDocId | null>(() => legalFromHash(window.location.hash));
  const pickService = (key: ServiceKey) => setCalcState(stateForServices([key]));
  const handleOrder = (text: string) => setOrder({ text });

  const openLegal = (id: LegalDocId) => setLegalDoc(id);
  const closeLegal = () => {
    setLegalDoc(null);
    if (legalFromHash(window.location.hash)) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  };

  // Поддержка прямых ссылок на разделы и документы (#policy, #consent)
  useEffect(() => {
    const onHashChange = () => {
      const doc = legalFromHash(window.location.hash);
      if (doc) setLegalDoc(doc);
    };
    window.addEventListener("hashchange", onHashChange);

    const { hash } = window.location;
    if (!hash || legalFromHash(hash)) {
      return () => window.removeEventListener("hashchange", onHashChange);
    }
    const target = document.getElementById(hash.slice(1));
    if (!target) {
      return () => window.removeEventListener("hashchange", onHashChange);
    }
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled && window.scrollY === 0 && window.location.hash === hash) {
        target.scrollIntoView({ behavior: "instant" });
      }
    });
    return () => {
      cancelled = true;
      window.removeEventListener("hashchange", onHashChange);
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
        <Contact order={order} onOpenLegal={openLegal} />
      </main>
      <Footer onOpenLegal={openLegal} />
      <MobileBar />
      {legalDoc && <LegalModal docId={legalDoc} onSelect={openLegal} onClose={closeLegal} />}
    </>
  );
}
