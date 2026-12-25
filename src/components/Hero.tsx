import type { CSSProperties } from "react";

import { HERO_PRICES, STATS } from "@/data/content";

import { ArrowUpRight } from "./icons";
import { NfcDemo } from "./NfcDemo";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-6 pt-[104px] sm:pt-[112px] md:pt-[136px]">
      <div
        aria-hidden="true"
        className="paper-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-32 size-[560px] rounded-full bg-flame/10 blur-[110px]"
      />

      <div className="shell relative">
        {/* мета-строка */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-ink/12 pb-4">
          <p className="eyebrow text-mute">Новосибирск · работаем по всей России</p>
          <p className="eyebrow hidden text-mute lg:block">NFC-метки · сайты · визитки · 12 лет на рынке</p>
          <p className="eyebrow flex items-center gap-2 text-ink">
            <span aria-hidden="true" className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-flame opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-flame" />
            </span>
            Принимаем заказы
          </p>
        </div>

        <div className="grid items-center gap-11 pb-4 pt-9 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10 lg:pb-12 lg:pt-14 xl:gap-14">
          <div>
            <p
              className="hero-rise eyebrow text-mute"
              style={{ "--rise-delay": "40ms" } as CSSProperties}
            >
              Мастерская рекламы «А-Принт»
            </p>

            <h1
              className="hero-rise display-hero mt-5"
              style={{ "--rise-delay": "110ms" } as CSSProperties}
            >
              Реклама,
              <br />
              к которой
              <br />
              <span className="text-flame">прикасаются.</span>
            </h1>

            <p
              className="hero-rise lead mt-7 max-w-[520px]"
              style={{ "--rise-delay": "190ms" } as CSSProperties}
            >
              Делаем NFC-метки, сайты и визитки для малого бизнеса. Одно касание телефона — и
              человек уже смотрит ваше меню, записывается или звонит.
            </p>

            <div
              className="hero-rise mt-8 flex flex-wrap gap-3"
              style={{ "--rise-delay": "260ms" } as CSSProperties}
            >
              <a href="#calc" className="btn btn-primary btn-arrow">
                Рассчитать проект
                <ArrowUpRight className="size-[18px]" />
              </a>
              <a href="#works" className="btn btn-line">
                Смотреть работы
              </a>
            </div>

            <ul
              className="hero-rise mt-9 flex flex-wrap items-center gap-x-8 gap-y-2.5 border-t border-ink/12 pt-6"
              style={{ "--rise-delay": "330ms" } as CSSProperties}
            >
              {HERO_PRICES.map((item) => (
                <li key={item.label} className="flex items-baseline gap-2 text-[13.5px]">
                  <span className="text-mute">{item.label}</span>
                  <span className="font-bold text-ink">{item.value}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="hero-rise w-full lg:justify-self-end"
            style={{ "--rise-delay": "300ms" } as CSSProperties}
          >
            <NfcDemo />
          </div>
        </div>

        <Reveal>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-7 border-t border-ink/12 pt-8 md:grid-cols-4 lg:gap-x-10">
            {STATS.map((stat) => (
              <div key={stat.value}>
                <dt className="font-display text-[24px] font-bold leading-none tracking-[-0.035em] sm:text-[28px] xl:text-[34px]">
                  {stat.value}
                </dt>
                <dd className="mt-2.5 max-w-[230px] text-[13px] leading-snug text-mute">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
