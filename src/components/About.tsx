import {
  ABOUT_FACTS,
  PROCESS_STEPS,
  REVIEWS,
  WORKSHOP_IMAGE,
  WORKSHOP_IMAGE_ALT,
} from "@/data/content";

import { ArrowUpRight, Check } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="relative py-20 md:py-28 xl:py-32">
      <div className="shell">
        <div className="grid items-center gap-9 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14 xl:gap-20">
          <Reveal>
            <figure className="relative">
              <div className="relative overflow-hidden rounded-frame bg-paper-3">
                <img
                  src={WORKSHOP_IMAGE}
                  alt={WORKSHOP_IMAGE_ALT}
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent"
                />
                <figcaption className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-flame px-4 py-3.5 text-ink shadow-[0_24px_50px_-24px_rgba(20,19,15,0.7)] sm:bottom-6 sm:left-6 sm:px-5 sm:py-4">
                  <span className="font-display text-[28px] font-extrabold leading-none tracking-[-0.04em] sm:text-[34px]">
                    12
                  </span>
                  <span className="max-w-[140px] text-[10.5px] font-bold uppercase leading-[1.35] tracking-[0.08em]">
                    лет делаем рекламу для малого бизнеса
                  </span>
                </figcaption>
              </div>
            </figure>
          </Reveal>

          <Reveal delay={90}>
            <SectionHeading
              num="04"
              label="Мастерская"
              title="Не подрядчики, а ваши печатники, дизайнеры и технари"
              titleClassName="text-[clamp(1.85rem,3vw,2.85rem)]"
            />
            <p className="mt-6 max-w-[580px] text-[15.5px] leading-[1.7] text-mute">
              «А-Принт» — небольшая мастерская рекламы. Начинали с листовок и визиток, а теперь к
              печати добавились сайты и NFC-метки. Всё делаем сами: так проще держать сроки и
              отвечать за результат.
            </p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {ABOUT_FACTS.map((fact) => (
                <li key={fact} className="flex gap-2.5 text-[14px] leading-snug">
                  <Check className="mt-0.5 size-4 shrink-0 text-flame" strokeWidth={2.1} />
                  <span className="text-ink/80">{fact}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 border-t border-ink/12 pt-5">
              <p className="eyebrow text-[10px] text-mute">Отзывы клиентов</p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2.5 text-[13.5px]">
                <a
                  href={REVIEWS.yandex.reviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline"
                >
                  Читать отзывы на Яндекс Картах
                  <ArrowUpRight className="size-3.5" />
                </a>
                <a
                  href={REVIEWS.gis.reviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline"
                >
                  Читать отзывы в 2ГИС
                  <ArrowUpRight className="size-3.5" />
                </a>
                <a
                  href={REVIEWS.yandex.writeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline font-bold text-flame"
                >
                  {REVIEWS.yandex.writeLabel}
                </a>
                <a
                  href={REVIEWS.gis.writeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline font-bold text-flame"
                >
                  {REVIEWS.gis.writeLabel}
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-16 md:mt-24">
            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
              <h3 className="display-section text-[clamp(1.6rem,2.8vw,2.5rem)]">
                Как проходит работа
              </h3>
              <p className="max-w-[430px] text-[14px] leading-[1.65] text-mute">
                Печать — от 2 дней, сайт — от 5 дней. Срочные задачи берём, если есть свободное окно
                в производстве.
              </p>
            </div>

            <ol className="mt-8 grid gap-x-6 gap-y-9 sm:grid-cols-2 md:mt-11 md:grid-cols-3 xl:grid-cols-5">
              {PROCESS_STEPS.map((step) => (
                <li key={step.num} className="border-t-2 border-ink/15 pt-5">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display text-[26px] font-bold leading-none tracking-[-0.04em] text-flame sm:text-[30px]">
                      {step.num}
                    </span>
                    <h4 className="font-display text-[16px] font-bold leading-tight tracking-[-0.02em] sm:text-[17px]">
                      {step.title}
                    </h4>
                  </div>
                  <p className="mt-3 text-[13.5px] leading-[1.65] text-mute">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
