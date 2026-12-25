import { useEffect, useMemo, useRef, useState } from "react";

import { Reveal } from "@/components/Reveal";
import { ArrowUpRight, Check, Close } from "@/components/icons";
import {
  CASES,
  CASE_FILTERS,
  TAG_LABELS,
  type CaseItem,
  type CaseTag,
} from "@/data/content";
import { useEscape, useFocusTrap, useLockBody } from "@/lib/hooks";
import { cn } from "@/utils/cn";
import { V2Head } from "@/v2/V2ui";

type V2WorksProps = {
  /** «Хочу так же»: подставить услуги кейса в калькулятор. */
  onApplyCase: (item: CaseItem) => void;
};

/**
 * Раскладка кейсов на широких экранах: 7 + 5 и 5 + 7 колонок из 12 —
 * так в сетке нет «сирот», а главный кейс получает больше места.
 */
const CARD_SPAN: Record<string, string> = {
  cafe: "lg:col-span-7",
  flowers: "lg:col-span-5",
  space: "lg:col-span-5",
  clay: "lg:col-span-7",
};

export function V2Works({ onApplyCase }: V2WorksProps) {
  const [filter, setFilter] = useState("all");
  const [openId, setOpenId] = useState<string | null>(null);

  const visible = useMemo(() => {
    const active = CASE_FILTERS.find((item) => item.id === filter);
    if (!active || active.tag === null) return CASES;
    const tag: CaseTag = active.tag;
    return CASES.filter((item) => item.tags.includes(tag));
  }, [filter]);

  const activeCase = CASES.find((item) => item.id === openId) ?? null;

  const handleWantSame = (item: CaseItem) => {
    onApplyCase(item);
    setOpenId(null);
    window.setTimeout(() => {
      document.getElementById("calc")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 90);
  };

  return (
    <section id="works" className="relative py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <V2Head
            label="работы"
            title={
              <>
                Кейсы: от касания
                <br className="hidden sm:block" />{" "}
                до заявки
              </>
            }
            text="Четыре проекта, в которых NFC-метки, сайт и печатная продукция работают на одну задачу. Нажмите на карточку, чтобы посмотреть задачу и решение."
          />
        </Reveal>

        <Reveal delay={70}>
          <div
            role="group"
            aria-label="Фильтр проектов"
            className="mt-8 flex flex-wrap gap-2 md:mt-10"
          >
            {CASE_FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
                className="v2-chip"
              >
                {item.label}
              </button>
            ))}
          </div>
        </Reveal>

        <p className="sr-only" role="status" aria-live="polite">
          Показано проектов: {visible.length}
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-12">
          {visible.map((item, index) => (
            <Reveal
              key={item.id}
              delay={Math.min(index, 3) * 60}
              className={cn("h-full", CARD_SPAN[item.id] ?? "lg:col-span-6")}
            >
              <CaseCard item={item} onOpen={() => setOpenId(item.id)} />
            </Reveal>
          ))}
        </div>
      </div>

      {activeCase ? (
        <CaseDialog
          item={activeCase}
          onClose={() => setOpenId(null)}
          onWantSame={handleWantSame}
        />
      ) : null}
    </section>
  );
}

/* --------------------------------- карточка -------------------------------- */

function Tags({ item, className }: { item: CaseItem; className?: string }) {
  return (
    <div className={cn("absolute left-4 top-4 flex flex-wrap gap-1.5 sm:left-5 sm:top-5", className)}>
      {item.tags.map((tag) => (
        <span
          key={tag}
          className="mono rounded-full border border-white/15 bg-night/60 px-2.5 py-1 text-[9.5px] leading-none text-white/80 backdrop-blur"
        >
          {TAG_LABELS[tag]}
        </span>
      ))}
    </div>
  );
}

function Year({ item, className }: { item: CaseItem; className?: string }) {
  return (
    <span
      className={cn(
        "mono absolute right-4 top-4 rounded-full border border-white/15 bg-night/60 px-2.5 py-1 text-[9.5px] leading-none text-white/70 backdrop-blur sm:right-5 sm:top-5",
        className,
      )}
    >
      {item.year}
    </span>
  );
}

function CaseCard({ item, onOpen }: { item: CaseItem; onOpen: () => void }) {
  if (item.featured) {
    return (
      <article className="group relative grid h-full overflow-hidden rounded-3xl border border-white/10 bg-panel transition-colors duration-300 hover:border-signal/40 xl:grid-cols-[0.92fr_1.08fr]">
        <div className="relative h-[230px] overflow-hidden sm:h-[300px] lg:h-[340px] xl:h-auto xl:min-h-[380px]">
          <img
            src={item.img}
            alt={item.imgAlt}
            decoding="async"
            className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.04]"
            style={{ objectPosition: item.imgPosition }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/15 to-transparent xl:bg-gradient-to-r xl:from-transparent xl:via-night/10 xl:to-panel"
          />
          <Tags item={item} />
          <Year item={item} />
        </div>

        <div className="flex flex-col justify-center p-6 sm:p-8 xl:p-9">
          <p className="mono text-signal">{item.kind}</p>
          <h3 className="mt-3 text-[clamp(1.5rem,2.4vw,2rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-white">
            {item.title}
          </h3>
          <p className="mt-4 max-w-[520px] text-[15px] leading-[1.65] text-white/55">
            {item.short}
          </p>

          <dl className="mt-6 grid grid-cols-3 gap-x-3 border-t border-white/10 pt-5 sm:gap-x-5">
            {item.facts.map((fact) => (
              <div key={fact.label} className="min-w-0">
                <dt className="text-[15px] font-extrabold leading-[1.15] tracking-[-0.03em] text-white sm:text-[17px]">
                  {fact.value}
                </dt>
                <dd className="mt-2 text-[10.5px] leading-snug text-white/40 sm:text-[11.5px]">
                  {fact.label}
                </dd>
              </div>
            ))}
          </dl>

          <button
            type="button"
            onClick={onOpen}
            aria-label={`Открыть кейс: ${item.title}`}
            className="mt-6 inline-flex cursor-pointer items-center gap-2 self-start text-[13.5px] font-bold text-signal after:absolute after:inset-0 after:content-['']"
          >
            Смотреть кейс
            <ArrowUpRight className="v2-arrow size-4" />
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-panel transition-colors duration-300 hover:border-signal/40">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={item.img}
          alt={item.imgAlt}
          decoding="async"
          className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.04]"
          style={{ objectPosition: item.imgPosition }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-night/80 via-night/10 to-transparent"
        />
        <Tags item={item} />
        <Year item={item} />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="mono text-signal">{item.kind}</p>
        <h3 className="mt-2.5 text-[21px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white">
          {item.title}
        </h3>
        <p className="mt-2.5 text-[14px] leading-[1.6] text-white/55">{item.short}</p>

        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-4 text-[12px] text-white/40">
          {item.facts.slice(0, 2).map((fact) => (
            <span key={fact.label}>
              <span className="font-bold text-white/85">{fact.value}</span> {fact.label}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={onOpen}
          aria-label={`Открыть кейс: ${item.title}`}
          className="mt-5 inline-flex cursor-pointer items-center gap-2 self-start text-[13.5px] font-bold text-signal after:absolute after:inset-0 after:content-['']"
        >
          Смотреть кейс
          <ArrowUpRight className="v2-arrow size-4" />
        </button>
      </div>
    </article>
  );
}

/* --------------------------------- диалог --------------------------------- */

function CaseDialog({
  item,
  onClose,
  onWantSame,
}: {
  item: CaseItem;
  onClose: () => void;
  onWantSame: (item: CaseItem) => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useLockBody(true);
  useFocusTrap(panelRef, true);
  useEscape(true, onClose);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => previousFocus?.focus?.();
  }, []);

  return (
    <div className="fixed inset-0 z-[95] overflow-y-auto bg-night/80 backdrop-blur-md">
      <div
        className="flex min-h-full items-start justify-center p-3 sm:p-6"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`v2-case-${item.id}`}
          className="relative my-auto w-full max-w-[900px] overflow-hidden rounded-3xl border border-white/10 bg-panel text-white shadow-[0_70px_140px_-40px_rgba(0,0,0,0.95)] [animation:rise-in_0.45s_cubic-bezier(0.2,0.7,0.2,1)_both]"
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Закрыть кейс"
            className="absolute right-3 top-3 z-20 grid size-11 cursor-pointer place-items-center rounded-full border border-white/15 bg-night/70 text-white backdrop-blur transition-colors duration-200 hover:bg-white hover:text-night sm:right-5 sm:top-5"
          >
            <Close className="size-5" />
          </button>

          <div className="relative h-[220px] overflow-hidden sm:h-[280px]">
            <img
              src={item.img}
              alt={item.imgAlt}
              decoding="async"
              className="absolute inset-0 size-full object-cover"
              style={{ objectPosition: item.imgPosition }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-panel via-panel/30 to-transparent"
            />
            <div className="absolute inset-x-5 bottom-5 sm:inset-x-9 sm:bottom-7">
              <p className="mono text-signal">
                {item.kind} · {item.year}
              </p>
              <h3
                id={`v2-case-${item.id}`}
                className="mt-2 text-[26px] font-extrabold leading-[1.05] tracking-[-0.035em] text-white sm:text-[36px]"
              >
                {item.title}
              </h3>
            </div>
          </div>

          <div className="p-6 pt-6 sm:p-9 sm:pt-8">
            <p className="text-[15px] leading-[1.65] text-white/65">{item.short}</p>

            <div className="mt-7 grid gap-7 md:grid-cols-2">
              <div>
                <h4 className="mono text-white/40">задача</h4>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-white/70">{item.task}</p>
              </div>
              <div>
                <h4 className="mono text-white/40">что сделали</h4>
                <ul className="mt-2.5 space-y-2.5">
                  {item.solution.map((line) => (
                    <li key={line} className="flex gap-2.5 text-[14px] leading-[1.6] text-white/70">
                      <Check className="mt-0.5 size-4 shrink-0 text-signal" strokeWidth={2.2} />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <dl className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3">
              {item.facts.map((fact) => (
                <div key={fact.label} className="bg-panel px-4 py-4">
                  <dt className="text-[20px] font-extrabold leading-none tracking-[-0.03em] text-white">
                    {fact.value}
                  </dt>
                  <dd className="mt-2 text-[11.5px] leading-snug text-white/45">{fact.label}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onWantSame(item)}
                className="v2-btn v2-btn--signal"
              >
                Хочу так же
                <ArrowUpRight className="v2-arrow size-[18px]" />
              </button>
              <button type="button" onClick={onClose} className="v2-btn v2-btn--line">
                Закрыть
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
