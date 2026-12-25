import { About } from "@/components/About";
import { Calculator } from "@/components/Calculator";
import { Contact } from "@/components/Contact";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { NfcSection } from "@/components/NfcSection";
import { PrintSection } from "@/components/PrintSection";
import { Services } from "@/components/Services";
import { Works } from "@/components/Works";
import { ArrowUpRight, Phone } from "@/components/icons";
import { CONTACTS } from "@/data/content";
import { useScrolled } from "@/lib/hooks";
import type { SiteProps } from "@/lib/variant";

/**
 * Вариант A — тёплый «бумажный» стиль: мастерская, чернила, сигнальный
 * оранжевый. Это основной и единственный вариант в опубликованной сборке.
 */
export default function VariantOne({
  calcState,
  onCalcChange,
  order,
  onOrder,
  onPickService,
  onApplyCase,
}: SiteProps) {
  return (
    <>
      <div aria-hidden="true" className="grain" />

      <a
        href="#services"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-[13px] focus:font-bold focus:text-paper"
      >
        Перейти к содержанию
      </a>

      <Header />

      <main>
        <Hero />
        <Marquee />
        <Services onPick={onPickService} />
        <NfcSection />
        <PrintSection onOrder={onOrder} />
        <Works onWantSame={onApplyCase} />
        <About />
        <Calculator state={calcState} onChange={onCalcChange} onOrder={onOrder} />
        <Faq />
        <Contact order={order} />
      </main>

      <Footer />
      <MobileBar />
    </>
  );
}

/** Нижняя панель быстрых действий для телефонов. */
function MobileBar() {
  const show = useScrolled(680);
  if (!show) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-paper/95 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl md:hidden [animation:rise-in_0.35s_cubic-bezier(0.2,0.7,0.2,1)_both]">
      <div className="mx-auto flex max-w-[520px] items-center gap-2.5">
        <a href={CONTACTS.phoneHref} className="btn btn-line btn-sm flex-1">
          <Phone className="size-4" />
          Позвонить
        </a>
        <a href="#calc" className="btn btn-primary btn-sm btn-arrow flex-1">
          Рассчитать
          <ArrowUpRight className="size-4" />
        </a>
      </div>
    </div>
  );
}
