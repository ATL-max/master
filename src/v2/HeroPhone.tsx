import { useEffect, useState } from "react";

import { Lock, Waves } from "@/components/icons";
import { cn } from "@/utils/cn";

import workCafe from "@/assets/img/work-cafe.jpg";
import workFlowers from "@/assets/img/work-flowers.jpg";
import workSpace from "@/assets/img/work-space.jpg";

type Scenario = {
  tab: string;
  brand: string;
  url: string;
  img: string;
  kicker: string;
  title: string;
  text: string;
  cta: string;
  tag: string;
};

const SCENARIOS: Scenario[] = [
  {
    tab: "Меню",
    brand: "тёплый хлеб",
    url: "teply-hleb.ru/menu",
    img: workCafe,
    kicker: "кофейня · меню",
    title: "Кофе, который греет",
    text: "Обжарка на месте. Завтраки с 8:00",
    cta: "Открыть меню",
    tag: "меню",
  },
  {
    tab: "Каталог",
    brand: "пион",
    url: "pion.nsk.ru/catalog",
    img: workFlowers,
    kicker: "мастерская цветов",
    title: "Букеты со смыслом",
    text: "Сезонные композиции и доставка по городу",
    cta: "Смотреть каталог",
    tag: "каталог",
  },
  {
    tab: "Запись",
    brand: "форма",
    url: "forma.nsk.ru/zapis",
    img: workSpace,
    kicker: "шоурум мебели",
    title: "Приходите смотреть вживую",
    text: "Шоурум во дворе, вход со стороны парковки",
    cta: "Записаться",
    tag: "запись",
  },
];

/**
 * Телефон, который сам показывает, что увидит клиент после касания метки:
 * три сценария (меню, каталог, запись) сменяют друг друга или выбираются вкладками.
 */
export function HeroPhone() {
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const timer = window.setInterval(
      () => setIndex((value) => (value + 1) % SCENARIOS.length),
      4200,
    );
    return () => window.clearInterval(timer);
  }, [auto]);

  const pick = (next: number) => {
    setAuto(false);
    setIndex(next);
  };

  const active = SCENARIOS[index];

  return (
    <div className="relative mx-auto w-full max-w-[540px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal/10 blur-[90px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07] sm:size-[420px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/[0.06] sm:size-[540px]"
      />

      <p className="mono relative text-center text-white/35">NFC-сценарий · нажмите на вкладку</p>

      <div className="relative mt-5 flex justify-center">
        <div className="relative w-[232px] sm:w-[252px]">
          {/* телефон */}
          <div className="relative rounded-[40px] border border-white/15 bg-gradient-to-b from-[#1b2632] via-[#0b1016] to-[#05070a] p-[9px] shadow-[0_70px_120px_-45px_rgba(0,0,0,0.95)]">
            <div className="relative aspect-[9/19] overflow-hidden rounded-[32px] bg-night">
              <div className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 pb-1 pt-2.5 text-[9px] font-medium leading-none text-white/65">
                <span>10:41</span>
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-2 h-[15px] w-[64px] -translate-x-1/2 rounded-full bg-black"
                />
                <span className="text-signal">NFC</span>
              </div>

              <div aria-hidden="true" className="v2-scanline" />

              {SCENARIOS.map((scenario, i) => (
                <div
                  key={scenario.url}
                  aria-hidden={i !== index}
                  className={cn(
                    "absolute inset-0 flex flex-col pt-[34px] transition-all duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]",
                    i === index
                      ? "translate-y-0 opacity-100"
                      : "pointer-events-none translate-y-2 opacity-0",
                  )}
                >
                  <div className="flex shrink-0 items-center justify-center gap-1.5 border-b border-white/8 bg-white/[0.04] py-1.5 text-[8px] font-medium text-white/50">
                    <Lock className="size-2.5" />
                    {scenario.url}
                  </div>

                  <div className="flex shrink-0 items-center justify-between px-4 py-2.5">
                    <span className="text-[11px] font-extrabold lowercase tracking-[-0.03em] text-white">
                      {scenario.brand}
                    </span>
                    <span aria-hidden="true" className="flex flex-col gap-[3px]">
                      <span className="h-[1.5px] w-3.5 rounded-full bg-white/70" />
                      <span className="h-[1.5px] w-3.5 rounded-full bg-white/70" />
                    </span>
                  </div>

                  <img
                    src={scenario.img}
                    alt=""
                    decoding="async"
                    className="h-[112px] w-full shrink-0 object-cover sm:h-[124px]"
                  />

                  <div className="flex min-h-0 flex-1 flex-col px-4 pb-3 pt-3">
                    <p className="mono text-[7.5px] leading-none text-signal">{scenario.kicker}</p>
                    <p className="mt-2 text-[15px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
                      {scenario.title}
                    </p>
                    <p className="mt-1.5 text-[9px] leading-snug text-white/45">{scenario.text}</p>
                    <span className="mt-2.5 rounded-lg bg-signal py-2 text-center text-[9.5px] font-bold leading-none text-night">
                      {scenario.cta}
                    </span>
                    <div className="mt-auto flex items-center justify-between gap-2 border-t border-white/8 pt-2.5 text-[8px] text-white/35">
                      <span>касание NFC</span>
                      <span className="font-medium text-signal">{scenario.tag}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* NFC-карточка, «приложенная» к телефону */}
          <div
            aria-hidden="true"
            className="absolute -left-3 bottom-[44px] w-[142px] rotate-[-8deg] rounded-2xl border border-white/12 bg-gradient-to-br from-[#1b2735] via-[#0c1219] to-[#182330] p-3.5 shadow-[0_34px_50px_-22px_rgba(0,0,0,0.95)] sm:-left-8 sm:w-[158px]"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-[9.5px] font-extrabold tracking-[-0.02em] text-white">
                А-ПРИНТ
              </span>
              <span className="mono rounded-full border border-white/15 px-1.5 py-0.5 text-[6.5px] leading-none text-white/60">
                NFC
              </span>
            </div>
            <div className="mt-7 flex items-end justify-between gap-2">
              <div className="min-w-0">
                <p className="mono text-[6.5px] leading-none text-white/35">касайтесь здесь</p>
                <p className="mt-1.5 truncate text-[9px] font-semibold leading-none text-white/80">
                  {active.url}
                </p>
              </div>
              <span className="relative grid size-8 shrink-0 place-items-center rounded-full bg-signal text-night">
                <span
                  key={index}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border border-signal [animation:v2-ripple_1.6s_ease-out_both]"
                />
                <Waves className="size-4" strokeWidth={2} />
              </span>
            </div>
          </div>
        </div>
      </div>

      <div
        role="group"
        aria-label="Сценарий NFC-метки"
        className="relative mt-8 flex flex-wrap justify-center gap-2"
      >
        {SCENARIOS.map((scenario, i) => (
          <button
            key={scenario.tab}
            type="button"
            aria-pressed={i === index}
            onClick={() => pick(i)}
            className="v2-chip"
          >
            <span
              aria-hidden="true"
              className={cn(
                "size-1.5 rounded-full transition-colors",
                i === index ? "bg-night" : "bg-signal/70",
              )}
            />
            {scenario.tab}
          </button>
        ))}
      </div>
    </div>
  );
}
