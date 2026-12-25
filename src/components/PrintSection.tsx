import {
  CONTACTS,
  PRINT_SERVICES,
  PRINT_SPECS_BAR,
  type PrintServiceDef,
} from "@/data/content";
import { cn } from "@/utils/cn";

import {
  ArrowUpRight,
  Banner,
  Check,
  Clock,
  Layers,
  Poster,
  Signboard,
  UvLamp,
  WhatsApp,
} from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const PRINT_ICONS = {
  layers: Layers,
  poster: Poster,
  banner: Banner,
  signboard: Signboard,
  uv: UvLamp,
} as const;

type PrintSectionProps = {
  /** Передаёт черновик заказа по выбранному виду печати в форму контактов. */
  onOrder: (text: string) => void;
};

export function PrintSection({ onOrder }: PrintSectionProps) {
  return (
    <section
      id="print"
      className="relative overflow-hidden bg-paper-2 py-20 md:py-28 xl:py-32"
    >
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]"
      />

      <div className="shell relative">
        <Reveal>
          <SectionHeading
            num="03"
            label="Широкоформатная и УФ-печать"
            title={
              <>
                Плёнка, плакаты,
                <br className="hidden sm:block" />{" "}баннеры, таблички и ПВХ
              </>
            }
            text="Печатаем наружную и интерьерную рекламу на собственном оборудовании: от одного плаката или режимной таблички до оформления фасада и витрин. Проверяем макет до запуска в печать."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
          {PRINT_SERVICES.map((item, index) => (
            <Reveal
              key={item.id}
              delay={Math.min(index, 4) * 70}
              className={cn(
                "h-full",
                index < 3
                  ? "lg:col-span-2"
                  : item.featured
                    ? "md:col-span-2 lg:col-span-3"
                    : "lg:col-span-3",
              )}
            >
              <PrintCard item={item} onOrder={onOrder} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-5 flex flex-col gap-5 rounded-frame border border-ink/12 bg-paper p-5 sm:p-7 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            <div className="flex flex-wrap gap-x-6 gap-y-2.5">
              {PRINT_SPECS_BAR.map((point) => (
                <span
                  key={point}
                  className="flex items-center gap-2 text-[13.5px] font-semibold text-ink/80"
                >
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-flame" />
                  {point}
                </span>
              ))}
            </div>

            <div className="flex shrink-0 flex-wrap gap-2.5">
              <a
                href="#contact"
                onClick={() =>
                  onOrder(
                    "Здравствуйте! Нужен расчёт широкоформатной / УФ-печати.\nЧто нужно (плёнка / плакат / баннер / табличка / ПВХ): \nРазмеры и тираж: ",
                  )
                }
                className="btn btn-ink btn-sm btn-arrow"
              >
                Прислать размеры на расчёт
                <ArrowUpRight className="size-4" />
              </a>
              <a
                href={`${CONTACTS.whatsappHref}?text=${encodeURIComponent(
                  "Здравствуйте! Нужен расчёт печати (плёнка / плакаты / баннер / табличка / УФ на ПВХ).",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-line btn-sm"
              >
                <WhatsApp className="size-4 text-[#1da851]" />
                WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function PrintCard({
  item,
  onOrder,
}: {
  item: PrintServiceDef;
  onOrder: (text: string) => void;
}) {
  const Icon = PRINT_ICONS[item.icon];
  const dark = Boolean(item.featured);

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-frame border p-6 transition-all duration-500 hover:-translate-y-1.5 sm:p-7",
        dark
          ? "border-transparent bg-ink text-paper shadow-[0_40px_80px_-45px_rgba(20,19,15,0.9)]"
          : "border-ink/12 bg-paper hover:border-ink/25 hover:shadow-[0_30px_60px_-45px_rgba(20,19,15,0.45)]",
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
        <span className="flex flex-wrap items-center gap-2">
          <span className={cn("eyebrow", dark ? "text-paper/45" : "text-mute")}>{item.num}</span>
          {item.badge ? (
            <span className="rounded-full bg-flame px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.12em] text-white">
              {item.badge}
            </span>
          ) : null}
        </span>

        <span
          className={cn(
            "grid size-11 shrink-0 place-items-center rounded-full border transition-colors duration-500",
            dark
              ? "border-white/15 bg-white/[0.04] text-flame"
              : "border-ink/12 text-ink group-hover:border-flame group-hover:bg-flame group-hover:text-white",
          )}
        >
          <Icon className="size-5" />
        </span>
      </div>

      <h3 className="display-card relative mt-5">{item.title}</h3>

      <p
        className={cn(
          "relative mt-3 text-[14.5px] leading-[1.65]",
          dark ? "text-paper/65" : "text-mute",
        )}
      >
        {item.description}
      </p>

      <ul className="relative mt-5 space-y-2">
        {item.specs.map((spec) => (
          <li key={spec} className="flex gap-2.5 text-[13.5px] leading-snug">
            <Check className="mt-0.5 size-4 shrink-0 text-flame" strokeWidth={2.1} />
            <span className={dark ? "text-paper/85" : "text-ink/80"}>{spec}</span>
          </li>
        ))}
      </ul>

      <div
        className={cn(
          "relative mt-6 border-t pt-5",
          dark ? "border-white/12" : "border-ink/10",
        )}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <span className="font-display text-[23px] font-bold leading-none tracking-[-0.03em] sm:text-[26px]">
            {item.price}
          </span>
          <span
            className={cn(
              "flex items-center gap-1.5 text-[12px] font-semibold",
              dark ? "text-paper/50" : "text-mute",
            )}
          >
            <Clock className="size-3.5" />
            {item.term}
          </span>
        </div>
        <p className={cn("mt-1.5 text-[12px]", dark ? "text-paper/45" : "text-mute")}>
          {item.priceNote}
        </p>
      </div>

      <div className="relative mt-auto pt-5">
        <a
          href="#contact"
          onClick={() => onOrder(item.orderDraft)}
          className={cn(
            "btn btn-sm btn-arrow w-full",
            dark ? "bg-flame text-white hover:bg-flame-2" : "btn-line",
          )}
        >
          Заказать расчёт
          <ArrowUpRight className="size-4" />
        </a>
      </div>
    </article>
  );
}
