import { EXTRA_SERVICES, SERVICE_CARDS, type ServiceCardDef } from "@/data/content";
import type { ServiceKey } from "@/data/pricing";
import { cn } from "@/utils/cn";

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
} from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const SERVICE_ICONS = { waves: Waves, monitor: Monitor, card: CardIcon } as const;
const EXTRA_ICONS = { pen: Pen, printer: Printer, signboard: Signboard } as const;

type ServicesProps = {
  /** Выбрать услугу в калькуляторе (кнопка ведёт к #calc). */
  onPick: (key: ServiceKey) => void;
};

export function Services({ onPick }: ServicesProps) {
  return (
    <section id="services" className="relative py-20 md:py-28 xl:py-32">
      <div className="shell">
        <Reveal>
          <SectionHeading
            num="01"
            label="Что делаем"
            title={
              <>
                Три вещи, которые
                <br className="hidden sm:block" />{" "} приводят клиента
              </>
            }
            text="Дизайн, печать и технологии — в одной мастерской. Можно заказать что-то одно, а можно собрать комплекс: при выборе двух услуг из трёх даём скидку 5%."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-3 lg:gap-5">
          {SERVICE_CARDS.map((card, index) => (
            <Reveal key={card.key} delay={index * 90} className="h-full">
              <ServiceCard card={card} onPick={onPick} />
            </Reveal>
          ))}
        </div>

        <div className="mt-4 grid gap-px overflow-hidden rounded-frame border border-ink/12 bg-ink/12 md:grid-cols-3">
          {EXTRA_SERVICES.map((service, index) => {
            const Icon = EXTRA_ICONS[service.icon];
            return (
              <Reveal key={service.title} delay={index * 80} className="h-full">
                <article className="flex h-full flex-col gap-4 bg-paper p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-4">
                    <Icon className="size-6 text-flame" />
                    <span className="text-[13px] font-bold text-mute">{service.price}</span>
                  </div>
                  <h3 className="font-display text-[18px] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[20px]">
                    {service.title}
                  </h3>
                  <p className="text-[14px] leading-[1.65] text-mute">{service.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  card,
  onPick,
}: {
  card: ServiceCardDef;
  onPick: (key: ServiceKey) => void;
}) {
  const Icon = SERVICE_ICONS[card.icon];
  const dark = Boolean(card.featured);

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-frame border p-6 transition-all duration-500 hover:-translate-y-1.5 sm:p-8",
        dark
          ? "border-transparent bg-ink text-paper shadow-[0_40px_80px_-45px_rgba(20,19,15,0.9)]"
          : "border-ink/12 bg-[#f8f4ee] hover:border-ink/25 hover:shadow-[0_30px_60px_-45px_rgba(20,19,15,0.45)]",
      )}
    >
      {dark ? (
        <>
          <div aria-hidden="true" className="noise" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full bg-flame/25 blur-[70px]"
          />
        </>
      ) : null}

      <div className="relative flex items-start justify-between gap-4">
        <span className="flex items-center gap-2">
          <span className={cn("eyebrow", dark ? "text-paper/40" : "text-mute")}>{card.num}</span>
          {dark ? (
            <span className="rounded-full bg-flame px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.12em] text-white">
              Чаще всего заказывают
            </span>
          ) : null}
        </span>
        <span
          className={cn(
            "grid size-12 shrink-0 place-items-center rounded-full border transition-colors duration-500",
            dark
              ? "border-white/15 bg-white/[0.04] text-flame"
              : "border-ink/12 text-ink group-hover:border-flame group-hover:bg-flame group-hover:text-white",
          )}
        >
          <Icon className="size-5" />
        </span>
      </div>

      <h3 className="display-card relative mt-6">{card.title}</h3>

      <p
        className={cn(
          "relative mt-3.5 text-[15px] leading-[1.65]",
          dark ? "text-paper/65" : "text-mute",
        )}
      >
        {card.description}
      </p>

      <ul className="relative mt-6 space-y-2.5">
        {card.features.map((feature) => (
          <li key={feature} className="flex gap-2.5 text-[14px] leading-snug">
            <Check className="mt-0.5 size-4 shrink-0 text-flame" strokeWidth={2.1} />
            <span className={dark ? "text-paper/85" : "text-ink/80"}>{feature}</span>
          </li>
        ))}
      </ul>

      <div
        className={cn(
          "relative mt-7 border-t pt-6",
          dark ? "border-white/12" : "border-ink/10",
        )}
      >
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="font-display text-[27px] font-bold leading-none tracking-[-0.03em] sm:text-[30px]">
            {card.price}
          </span>
          <span className={cn("text-[12.5px]", dark ? "text-paper/45" : "text-mute")}>
            {card.priceNote}
          </span>
        </div>
      </div>

      <div className="relative mt-auto flex flex-col gap-4 pt-6">
        <p
          className={cn(
            "flex items-center gap-2 text-[12.5px] font-semibold",
            dark ? "text-paper/50" : "text-mute",
          )}
        >
          <Clock className="size-4" />
          {card.term}
        </p>
        <a
          href="#calc"
          onClick={() => onPick(card.key)}
          className={cn(
            "btn btn-arrow w-full",
            dark ? "bg-flame text-white hover:bg-flame-2" : "btn-line",
          )}
        >
          Рассчитать
          <ArrowUpRight className="size-[18px]" />
        </a>
      </div>
    </article>
  );
}
