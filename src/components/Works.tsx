import { useMemo, useState } from "react";

import { CASES, CASE_FILTERS, TAG_LABELS, type CaseItem, type CaseTag } from "@/data/content";
import { cn } from "@/utils/cn";

import { CaseModal } from "./CaseModal";
import { ArrowUpRight } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type WorksProps = {
  /** Подставить услуги кейса в калькулятор. */
  onWantSame: (item: CaseItem) => void;
};

export function Works({ onWantSame }: WorksProps) {
  const [filter, setFilter] = useState<string>("all");
  const [openId, setOpenId] = useState<string | null>(null);

  const visible = useMemo(() => {
    const active = CASE_FILTERS.find((item) => item.id === filter);
    if (!active || active.tag === null) return CASES;
    const tag: CaseTag = active.tag;
    return CASES.filter((item) => item.tags.includes(tag));
  }, [filter]);

  const activeCase = CASES.find((item) => item.id === openId) ?? null;

  /** «Хочу так же»: закрываем окно, подставляем услуги и ведём к калькулятору. */
  const handleWantSame = (item: CaseItem) => {
    onWantSame(item);
    setOpenId(null);
    window.setTimeout(() => {
      document.getElementById("calc")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 90);
  };

  return (
    <section id="works" className="relative py-20 md:py-28 xl:py-32">
      <div className="shell">
        <Reveal>
          <SectionHeading
            num="04"
            label="Работы"
            title={
              <>
                Сделали — <br className="hidden sm:block" />{" "}
                и это работает
              </>
            }
            text="Четыре проекта, в которых NFC, сайт и печать сложились в одну историю. Нажмите на карточку, чтобы посмотреть задачу и решение."
          />
        </Reveal>

        <Reveal delay={80}>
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
                className="chip py-2.5 text-[13.5px]"
              >
                {item.label}
              </button>
            ))}
          </div>
        </Reveal>

        <p className="sr-only" role="status" aria-live="polite">
          Показано проектов: {visible.length}
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:gap-6">
          {visible.map((item, index) => (
            <Reveal key={item.id} delay={Math.min(index, 3) * 70} className="h-full">
              <CaseCard item={item} onOpen={() => setOpenId(item.id)} />
            </Reveal>
          ))}
        </div>
      </div>

      <CaseModal item={activeCase} onClose={() => setOpenId(null)} onWantSame={handleWantSame} />
    </section>
  );
}

function CaseCard({ item, onOpen }: { item: CaseItem; onOpen: () => void }) {
  const dark = Boolean(item.featured);

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-frame border transition-all duration-500 hover:-translate-y-1.5",
        dark
          ? "border-transparent bg-ink text-paper shadow-[0_40px_80px_-45px_rgba(20,19,15,0.9)]"
          : "border-ink/12 bg-[#f8f4ee] hover:border-ink/25 hover:shadow-[0_30px_60px_-45px_rgba(20,19,15,0.45)]",
      )}
    >
      <div className="case-media relative aspect-[4/3] overflow-hidden bg-paper-3">
        <img
          src={item.img}
          alt={item.imgAlt}
          decoding="async"
          className="size-full object-cover"
          style={{ objectPosition: item.imgPosition }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <div className="absolute left-4 top-4 flex flex-wrap gap-1.5 sm:left-5 sm:top-5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-paper/92 px-2.5 py-1 text-[10px] font-bold uppercase leading-none tracking-[0.1em] text-ink backdrop-blur-sm"
            >
              {TAG_LABELS[tag]}
            </span>
          ))}
        </div>
        <span className="absolute right-4 top-4 rounded-full bg-ink/55 px-2.5 py-1 text-[10px] font-bold leading-none tracking-[0.1em] text-paper backdrop-blur-sm sm:right-5 sm:top-5">
          {item.year}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11.5px] font-bold uppercase leading-none tracking-[0.12em] text-flame">
              {item.kind}
            </p>
            <h3 className="mt-3 font-display text-[21px] font-bold leading-[1.1] tracking-[-0.025em] sm:text-[24px]">
              {item.title}
            </h3>
          </div>
          <span
            aria-hidden="true"
            className={cn(
              "grid size-10 shrink-0 place-items-center rounded-full border transition-all duration-500 group-hover:border-flame group-hover:bg-flame group-hover:text-white",
              dark ? "border-white/20 text-paper" : "border-ink/15 text-ink",
            )}
          >
            <ArrowUpRight className="size-[18px]" />
          </span>
        </div>

        <p
          className={cn(
            "mt-3 text-[14.5px] leading-[1.65]",
            dark ? "text-paper/65" : "text-mute",
          )}
        >
          {item.short}
        </p>

        <div
          className={cn(
            "mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t pt-4",
            dark ? "border-white/12" : "border-ink/10",
          )}
        >
          {item.facts.slice(0, 2).map((fact) => (
            <span key={fact.label} className="text-[12px] leading-none">
              <span className={cn("font-bold", dark ? "text-paper" : "text-ink")}>
                {fact.value}
              </span>
              <span className={cn("ml-1.5", dark ? "text-paper/45" : "text-mute")}>
                {fact.label}
              </span>
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={onOpen}
          aria-label={`Открыть кейс: ${item.title}`}
          className="mt-5 inline-flex cursor-pointer items-center gap-2 self-start text-[13.5px] font-bold after:absolute after:inset-0 after:content-['']"
        >
          Смотреть кейс
          <ArrowUpRight className="size-4" />
        </button>
      </div>
    </article>
  );
}
