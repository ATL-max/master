import { useState } from "react";

import { Reveal } from "@/components/Reveal";
import {
  ArrowUpRight,
  CardIcon,
  Check,
  Clock,
  Monitor,
  Pen,
  Printer,
  Signboard,
  Waves,
  WhatsApp,
} from "@/components/icons";
import {
  ABOUT_FACTS,
  CONTACTS,
  EXTRA_SERVICES,
  NFC_FACTS,
  NFC_STEPS,
  PROCESS_STEPS,
  SERVICE_CARDS,
  WORKSHOP_IMAGE,
  WORKSHOP_IMAGE_ALT,
} from "@/data/content";
import type { ServiceKey } from "@/data/pricing";
import { V2Head } from "@/v2/V2ui";

const SERVICE_ICONS = { waves: Waves, monitor: Monitor, card: CardIcon } as const;
const EXTRA_ICONS = { pen: Pen, printer: Printer, signboard: Signboard } as const;

/* ------------------------------- услуги ---------------------------- */

export function V2Services({ onPick }: { onPick: (key: ServiceKey) => void }) {
  return (
    <section id="services" className="relative py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <V2Head
            label="услуги"
            title={
              <>
                Три услуги,
                <br className="hidden sm:block" />{" "}
                которые работают вместе
              </>
            }
            text="Можно заказать что-то одно, а можно собрать комплекс: NFC-метки, сайт и визитки, которые ведут клиента по одному сценарию. При выборе двух услуг из трёх — скидка 5%."
          />
        </Reveal>

        <div className="mt-10 border-t border-white/10 md:mt-14">
          {SERVICE_CARDS.map((card, index) => {
            const Icon = SERVICE_ICONS[card.icon];
            return (
              <Reveal key={card.key} delay={index * 70}>
                <article className="group grid gap-5 border-b border-white/10 py-7 md:grid-cols-[56px_minmax(0,1fr)_230px] md:gap-8 md:py-9">
                  <div className="flex items-center gap-3 md:items-start">
                    <span className="mono text-signal">{card.num}</span>
                    <Icon className="size-5 text-white/35 transition-colors duration-300 group-hover:text-signal md:hidden" />
                  </div>

                  <div>
                    <h3 className="text-[clamp(1.7rem,2.8vw,2.5rem)] font-extrabold leading-none tracking-[-0.04em] text-white transition-colors duration-300 group-hover:text-signal">
                      {card.title}
                    </h3>
                    <p className="mt-4 max-w-[600px] text-[15px] leading-[1.65] text-white/55">
                      {card.description}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2.5">
                      {card.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-baseline gap-2 text-[13px] text-white/65"
                        >
                          <span aria-hidden="true" className="size-1 shrink-0 rounded-full bg-signal" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <p className="mono mt-4 flex items-center gap-2 text-white/35">
                      <Clock className="size-3.5 text-signal" />
                      {card.term}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-4 md:items-end md:text-right">
                    <div>
                      <p className="text-[26px] font-extrabold leading-none tracking-[-0.035em] text-white">
                        {card.price}
                      </p>
                      <p className="mt-2 text-[11.5px] leading-snug text-white/40">
                        {card.priceNote}
                      </p>
                    </div>
                    <a
                      href="#calc"
                      onClick={() => onPick(card.key)}
                      className="v2-btn v2-btn--line v2-btn--sm"
                    >
                      Рассчитать
                      <ArrowUpRight className="v2-arrow size-4" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {EXTRA_SERVICES.map((service, index) => {
            const Icon = EXTRA_ICONS[service.icon];
            return (
              <Reveal key={service.title} delay={index * 70} className="h-full">
                <article className="flex h-full flex-col gap-3.5 rounded-2xl border border-white/10 bg-panel p-6 transition-colors duration-300 hover:border-signal/40">
                  <div className="flex items-center justify-between gap-4">
                    <Icon className="size-5 text-signal" />
                    <span className="mono text-white/45">{service.price}</span>
                  </div>
                  <h3 className="text-[18px] font-extrabold leading-[1.15] tracking-[-0.025em] text-white">
                    {service.title}
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-white/50">{service.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ NFC-блок --------------------------- */

const NFC_TARGETS = [
  { label: "Меню и прайс", url: "https://teply-hleb.ru/menu" },
  { label: "Запись и бронь", url: "https://forma.nsk.ru/zapis" },
  {
    label: "Отзывы на картах",
    url: "https://yandex.ru/maps/org/a_print/233173619940/reviews/",
  },
  { label: "Каталог", url: "https://pion.nsk.ru/catalog" },
  { label: "Мессенджер", url: "https://wa.me/79139177500" },
  { label: "Ваш сайт", url: "https://ваш-сайт.ru" },
];

export function V2Nfc() {
  const [target, setTarget] = useState(0);
  const active = NFC_TARGETS[target];

  return (
    <section id="nfc" className="relative py-20 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-40 size-[520px] -translate-x-1/2 rounded-full bg-signal/[0.06] blur-[130px]"
      />
      <div className="shell relative">
        <Reveal>
          <V2Head
            label="nfc-метки"
            title={
              <>
                Одно касание
                <br className="hidden sm:block" />{" "}
                вместо QR-кода
              </>
            }
            text="Внутри метки — миниатюрный чип с антенной. Телефон считывает его на расстоянии пары сантиметров и сам открывает ссылку. Никаких приложений: только интернет для загрузки страницы."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 md:mt-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-6">
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-panel p-6 sm:p-8">
              <p className="mono text-white/40">куда ведёт метка</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {NFC_TARGETS.map((item, index) => (
                  <button
                    key={item.label}
                    type="button"
                    aria-pressed={index === target}
                    onClick={() => setTarget(index)}
                    className="v2-chip"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <p className="mt-5 text-[14px] leading-relaxed text-white/50">
                Одна метка — один сценарий. Напечатаем партии с разными ссылками: для стойки,
                столиков, упаковки или витрин.
              </p>

              <div className="mt-6 divide-y divide-white/8 border-t border-white/10">
                {NFC_STEPS.map((step) => (
                  <div key={step.num} className="flex gap-4 py-4">
                    <span className="mono shrink-0 text-signal">{step.num}</span>
                    <div>
                      <p className="text-[15px] font-bold leading-snug text-white">{step.title}</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-white/45">{step.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-5">
            <Reveal delay={80}>
              <div
                role="group"
                aria-label="Пример записи NFC-метки"
                className="rounded-3xl border border-white/10 bg-[#05070a] p-5 font-mono text-[12.5px] leading-[1.9] sm:p-6"
              >
                <div className="flex items-center gap-1.5">
                  <span aria-hidden="true" className="size-2.5 rounded-full bg-berry" />
                  <span aria-hidden="true" className="size-2.5 rounded-full bg-sun" />
                  <span aria-hidden="true" className="size-2.5 rounded-full bg-signal" />
                  <span className="ml-3 text-[10px] uppercase tracking-[0.16em] text-white/30">
                    atlant-print ~ nfc
                  </span>
                </div>
                <div className="mt-5 space-y-0.5 text-white/70">
                  <p>
                    <span className="text-signal">$</span> nfc write --target «
                    {active.label.toLowerCase()}»
                  </p>
                  <p className="text-white/40">чип: NTAG213 · 504 байта · читается в фоне</p>
                  <p className="text-white/40">
                    ссылка: <span className="break-all text-white/80">{active.url}</span>
                  </p>
                  <p>
                    <span className="text-signal">✓</span> iPhone 15 — открывается
                  </p>
                  <p>
                    <span className="text-signal">✓</span> Android 14 — открывается
                  </p>
                  <p>
                    <span className="text-signal">→</span> готово: 100 меток к печати
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="grid gap-4 sm:grid-cols-3">
                {NFC_FACTS.map((fact, index) => (
                  <div
                    key={fact}
                    className="rounded-2xl border border-white/10 bg-panel px-4 py-4"
                  >
                    <p className="mono text-white/30">0{index + 1}</p>
                    <p className="mt-2 text-[14px] font-semibold leading-snug text-white/85">
                      {fact}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="rounded-3xl bg-signal p-6 text-night sm:p-7">
                <p className="text-[22px] font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-[26px]">
                  Напечатаем метки и настроим под ваш сценарий
                </p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-night/70">
                  Тираж от 10 штук. Нужен только адрес ссылки — остальное сделаем сами.
                </p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <a href="#calc" className="v2-btn v2-btn--night v2-btn--sm">
                    Подобрать метку
                    <ArrowUpRight className="v2-arrow size-4" />
                  </a>
                  <a
                    href={CONTACTS.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="v2-btn v2-btn--nightline v2-btn--sm"
                  >
                    <WhatsApp className="size-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ мастерская ------------------------- */

export function V2About() {
  return (
    <section id="about" className="relative py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-9 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-14">
          <Reveal>
            <figure className="relative overflow-hidden rounded-3xl border border-white/10">
              <img
                src={WORKSHOP_IMAGE}
                alt={WORKSHOP_IMAGE_ALT}
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-night via-night/25 to-transparent"
              />
              <figcaption className="absolute inset-x-5 bottom-5 flex flex-wrap items-end justify-between gap-3 sm:inset-x-7 sm:bottom-7">
                <span className="mono rounded-full border border-white/15 bg-night/70 px-3 py-1.5 text-white/70 backdrop-blur">
                  мастерская · {CONTACTS.city}
                </span>
                <span className="mono text-signal">12 лет в рекламе</span>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={80}>
            <p className="mono flex items-center gap-3 text-white/45">
              <span aria-hidden="true" className="h-px w-8 bg-signal" />
              <span className="text-signal">/ мастерская</span>
            </p>
            <h2 className="mt-5 text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-white">
              Своя печать, свои дизайнеры, свои метки
            </h2>
            <p className="mt-6 max-w-[560px] text-[15.5px] leading-[1.7] text-white/55">
              «А-Принт» — небольшая мастерская рекламы в Новосибирске. Начинали с листовок и
              визиток, теперь к печати добавились сайты и NFC-метки. Всё делаем сами: так проще
              держать сроки и отвечать за результат.
            </p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {ABOUT_FACTS.map((fact) => (
                <li key={fact} className="flex gap-2.5 text-[14px] leading-snug text-white/75">
                  <Check className="mt-0.5 size-4 shrink-0 text-signal" strokeWidth={2.1} />
                  {fact}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-14 md:mt-20">
            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
              <h3 className="text-[clamp(1.5rem,2.6vw,2.2rem)] font-extrabold leading-none tracking-[-0.035em] text-white">
                Как проходит работа
              </h3>
              <p className="max-w-[430px] text-[13.5px] leading-[1.6] text-white/45">
                Печать — от 2 дней, сайт — от 5 дней. Срочные задачи берём, если есть свободное
                окно в производстве.
              </p>
            </div>
            <ol className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
              {PROCESS_STEPS.map((step) => (
                <li key={step.num} className="relative border-t border-white/12 pt-5">
                  <span aria-hidden="true" className="absolute -top-px left-0 h-px w-10 bg-signal" />
                  <span className="mono text-signal">{step.num}</span>
                  <h4 className="mt-3 text-[16px] font-extrabold leading-tight tracking-[-0.02em] text-white">
                    {step.title}
                  </h4>
                  <p className="mt-2.5 text-[13.5px] leading-[1.6] text-white/50">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
