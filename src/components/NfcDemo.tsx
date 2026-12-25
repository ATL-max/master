import { useEffect, useRef, useState } from "react";

import { useInView } from "@/lib/hooks";
import { cn } from "@/utils/cn";

import cafe from "@/assets/img/work-cafe.webp";

import { ArrowUpRight, Check, Lock, Waves } from "./icons";

/**
 * Интерактивный макет: карточку можно «приложить» к телефону —
 * экран переключается с заглушки на мини-сайт кофейни.
 */
export function NfcDemo() {
  const [tapped, setTapped] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, 0.35);
  const played = useRef(false);

  // один показательный «тап», когда блок появился на экране
  useEffect(() => {
    if (!inView || played.current) return;
    played.current = true;
    const timer = window.setTimeout(() => setTapped(true), 1400);
    return () => window.clearTimeout(timer);
  }, [inView]);

  return (
    <div className="relative h-full overflow-hidden rounded-frame bg-ink p-5 pb-6 text-paper shadow-[0_50px_100px_-55px_rgba(20,19,15,0.9)] sm:p-8 sm:pb-7">
      <div aria-hidden="true" className="noise" />
      <div
        aria-hidden="true"
        className="dot-grid-light pointer-events-none absolute inset-0 opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 size-80 rounded-full bg-flame/30 blur-[85px]"
      />

      <div className="relative flex items-center justify-between gap-4">
        <span className="eyebrow text-[10px] text-paper/45">
          NFC-демо <span className="hidden sm:inline">· нажмите на карточку</span>
        </span>
        <span
          className={cn(
            "flex items-center gap-2 rounded-full border px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.12em] transition-colors duration-500",
            tapped ? "border-emerald-400/40 text-emerald-300" : "border-white/15 text-paper/45",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "size-1.5 rounded-full transition-colors duration-500",
              tapped ? "bg-emerald-400" : "bg-paper/40",
            )}
          />
          {tapped ? "сайт открыт" : "ждёт касания"}
        </span>
      </div>

      <div
        ref={stageRef}
        className="relative mt-2 h-[408px] sm:h-[440px] lg:h-[438px] xl:h-[468px]"
      >
        {/* декор сцены */}
        <div
          aria-hidden="true"
          className="absolute -right-10 -top-6 size-48 rounded-full border border-dashed border-white/10 sm:-right-14 sm:-top-10 sm:size-64"
        />
        <div
          aria-hidden="true"
          className="absolute left-[46%] top-1/2 hidden h-px w-14 -translate-y-1/2 bg-white/10 xl:block"
        />

        {/* телефон */}
        <div className="absolute right-0 top-1/2 z-10 w-[170px] -translate-y-1/2 sm:right-[4%] sm:w-[178px] lg:right-[3%] lg:w-[176px] xl:right-[5%] xl:w-[206px]">
          <div className="relative">
            {/* волны в точке касания */}
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute -left-3 bottom-[22%] z-20 grid size-20 place-items-center transition-opacity duration-500",
                tapped ? "opacity-100" : "opacity-0",
              )}
            >
              <span className="absolute inset-0 animate-[tap-wave_1.8s_ease-out_infinite] rounded-full border border-flame" />
              <span className="absolute inset-0 animate-[tap-wave_1.8s_ease-out_infinite] rounded-full border border-flame [animation-delay:0.7s]" />
            </div>

            <div className="relative rounded-[30px] bg-[#080807] p-[6px] shadow-[0_40px_60px_-20px_rgba(0,0,0,0.9)] ring-1 ring-white/12 sm:rounded-[34px] sm:p-[7px]">
              <div
                aria-hidden="true"
                className="relative aspect-[9/19] overflow-hidden rounded-[25px] bg-paper text-ink sm:rounded-[28px]"
              >
                {/* экран блокировки */}
                <div
                  aria-hidden={tapped}
                  className={cn(
                    "absolute inset-0 flex flex-col bg-gradient-to-b from-ink-3 via-ink-2 to-ink p-4 text-paper transition-all duration-700",
                    tapped ? "scale-[0.96] opacity-0" : "opacity-100",
                  )}
                >
                  <div className="mx-auto h-[6px] w-14 shrink-0 rounded-full bg-white/15 sm:w-16" />
                  <div className="flex flex-1 flex-col items-center justify-center text-center">
                    <p className="font-display text-[34px] font-semibold leading-none tracking-[-0.05em] sm:text-[40px]">
                      10:41
                    </p>
                    <p className="mt-2.5 text-[8.5px] font-bold uppercase tracking-[0.18em] text-paper/40">
                      приложите метку
                    </p>
                    <div className="mt-6 flex flex-col items-center gap-2">
                      <span className="relative grid size-10 place-items-center rounded-full border border-white/12">
                        <span className="absolute inset-0 animate-[tap-wave_1.8s_ease-out_infinite] rounded-full border border-flame/70" />
                        <Waves className="size-4 text-flame" />
                      </span>
                      <p className="max-w-[110px] text-[8.5px] font-medium leading-snug text-paper/55">
                        Поднесите телефон к карточке — сайт откроется сам
                      </p>
                    </div>
                  </div>
                </div>

                {/* мини-сайт */}
                <div
                  aria-hidden={!tapped}
                  className={cn(
                    "absolute inset-0 flex flex-col bg-paper transition-all duration-700",
                    tapped ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
                  )}
                >
                  <div className="flex shrink-0 items-center justify-center gap-1 border-b border-ink/8 bg-paper-2/70 py-1.5 text-[7px] font-bold text-mute">
                    <Lock className="size-2.5" />
                    teply-hleb.ru
                  </div>

                  <div className="flex shrink-0 items-center justify-between px-3 pb-2 pt-2.5">
                    <span className="font-display text-[8.5px] font-extrabold leading-none tracking-[-0.04em]">
                      тёплый хлеб
                    </span>
                    <span className="flex flex-col gap-[3px]">
                      <span className="h-[1.5px] w-3.5 rounded-full bg-ink" />
                      <span className="h-[1.5px] w-3.5 rounded-full bg-ink" />
                    </span>
                  </div>

                  <img
                    src={cafe}
                    alt=""
                    className="h-[80px] w-full shrink-0 object-cover sm:h-[100px]"
                    decoding="async"
                  />

                  <div className="flex min-h-0 flex-1 flex-col px-3 pb-3 pt-2.5">
                    <p className="text-[6.5px] font-bold uppercase tracking-[0.16em] text-flame">
                      кофейня · меню
                    </p>
                    <p className="mt-1 font-display text-[12px] font-bold leading-[1.08] tracking-[-0.02em]">
                      Кофе, который греет
                    </p>
                    <p className="mt-1 text-[7.5px] leading-snug text-mute">
                      Обжарка на месте, завтраки с 8:00
                    </p>
                    <span className="mt-2.5 rounded-full bg-flame py-1.5 text-center text-[8.5px] font-bold leading-none text-white">
                      Открыть меню
                    </span>
                    <div className="mt-2.5 space-y-[5px] border-t border-ink/10 pt-2">
                      {[
                        ["Фильтр", "180 ₽"],
                        ["Флэт уайт", "220 ₽"],
                        ["Круассан", "160 ₽"],
                      ].map(([name, price]) => (
                        <div key={name} className="flex items-baseline gap-1 text-[8px]">
                          <span className="font-semibold">{name}</span>
                          <span className="mb-[2px] flex-1 border-b border-dotted border-ink/25" />
                          <span className="font-bold">{price}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              aria-hidden="true"
              className={cn(
                "absolute -right-2 top-9 z-20 flex items-center gap-1.5 rounded-full bg-flame px-2.5 py-1.5 text-[9px] font-bold text-white shadow-[0_12px_24px_-10px_rgba(0,0,0,0.8)] transition-all duration-500",
                tapped ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
              )}
            >
              <Check className="size-3" strokeWidth={2.4} />
              сайт открыт
            </div>

            <p className="sr-only" role="status" aria-live="polite">
              {tapped ? "Метка считана. Открылся сайт кофейни «Тёплый хлеб»." : ""}
            </p>
          </div>
        </div>

        {/* NFC-карточка */}
        <button
          type="button"
          aria-pressed={tapped}
          onClick={() => setTapped((value) => !value)}
          aria-label={
            tapped
              ? "Убрать NFC-карточку от телефона"
              : "Приложить NFC-карточку к телефону и открыть сайт"
          }
          className={cn(
            "absolute bottom-[7%] left-0 z-20 block w-[176px] rotate-[-8deg] cursor-pointer p-0 text-left transition-[translate,rotate] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] sm:w-[204px] lg:w-[172px] xl:w-[236px]",
            tapped &&
              "translate-x-[86px] -translate-y-[26px] rotate-[-3deg] sm:translate-x-[96px] sm:-translate-y-[30px] md:translate-x-[170px] md:-translate-y-[52px] lg:translate-x-[10px] lg:-translate-y-[20px] lg:rotate-[-4deg] xl:translate-x-[92px] xl:-translate-y-[42px] xl:rotate-[-3deg]",
          )}
        >
          <span className="relative flex aspect-[1.585/1] w-full flex-col justify-between overflow-hidden rounded-[16px] bg-paper p-4 text-ink shadow-[0_26px_40px_-18px_rgba(0,0,0,0.95)] ring-1 ring-black/5 transition-shadow duration-500 hover:shadow-[0_30px_50px_-16px_rgba(0,0,0,1)] sm:rounded-[20px] sm:p-5">
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-white/70 via-transparent to-paper-3/70"
            />
            <span className="relative flex items-start justify-between gap-2">
              <span className="font-display text-[10px] font-extrabold leading-none tracking-[-0.05em] sm:text-[11px]">
                А-ПРИНТ
              </span>
              <span className="rounded-full border border-ink/20 px-1.5 py-0.5 text-[7px] font-bold uppercase leading-none tracking-[0.14em] sm:text-[8px]">
                NFC
              </span>
            </span>
            <span className="relative flex items-end justify-between gap-3">
              <span className="flex flex-col gap-1">
                <span className="text-[8px] font-bold uppercase leading-none tracking-[0.16em] text-mute sm:text-[9px]">
                  касайтесь здесь
                </span>
                <span className="text-[10px] font-bold leading-none sm:text-[11px]">
                  ваш-сайт.рф
                </span>
              </span>
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-flame text-white sm:size-11">
                <Waves className="size-[18px] sm:size-5" strokeWidth={1.9} />
              </span>
            </span>
          </span>
        </button>
      </div>

      <div className="relative flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-white/10 pt-5">
        <p className="max-w-[300px] text-[12.5px] leading-snug text-paper/50">
          Одна метка — один сценарий. Ссылку в чип пишем мы, вам остаётся касаться.
        </p>
        <a href="#calc" className="link-underline text-paper transition-colors duration-200 hover:text-flame">
          Хочу метку
          <ArrowUpRight className="size-4" />
        </a>
      </div>
    </div>
  );
}
