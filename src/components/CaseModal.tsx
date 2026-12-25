import { useEffect, useRef } from "react";

import { TAG_LABELS, type CaseItem } from "@/data/content";
import { useEscape, useLockBody } from "@/lib/hooks";

import { ArrowUpRight, Check, Close } from "./icons";

type CaseModalProps = {
  item: CaseItem | null;
  onClose: () => void;
  onWantSame: (item: CaseItem) => void;
};

export function CaseModal({ item, onClose, onWantSame }: CaseModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = Boolean(item);

  useLockBody(open);
  useEscape(open, onClose);

  useEffect(() => {
    if (!item) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previousFocus?.focus?.();
    };
  }, [item]);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-[95] overflow-y-auto bg-ink/70 backdrop-blur-md">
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
        aria-labelledby={`case-${item.id}-title`}
        className="relative my-auto w-full max-w-[1080px] overflow-hidden rounded-frame bg-paper text-ink shadow-[0_60px_120px_-30px_rgba(0,0,0,0.75)] [animation:rise-in_0.45s_cubic-bezier(0.2,0.7,0.2,1)_both]"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Закрыть кейс"
          className="absolute right-3 top-3 z-20 grid size-11 cursor-pointer place-items-center rounded-full border border-ink/10 bg-paper/90 text-ink backdrop-blur transition-colors duration-200 hover:bg-ink hover:text-paper sm:right-5 sm:top-5"
        >
          <Close className="size-5" />
        </button>

        <div className="grid md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="relative h-[230px] sm:h-[300px] md:h-auto md:min-h-[640px]">
            <img
              src={item.img}
              alt={item.imgAlt}
              className="absolute inset-0 size-full object-cover"
              style={{ objectPosition: item.imgPosition }}
            />
          </div>

          <div className="p-6 pt-7 sm:p-9 lg:p-11">
            <div className="flex flex-wrap gap-1.5 pr-12">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-ink/15 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.1em] text-ink/70"
                >
                  {TAG_LABELS[tag]}
                </span>
              ))}
              <span className="rounded-full border border-ink/15 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.1em] text-ink/70">
                {item.year}
              </span>
            </div>

            <h3
              id={`case-${item.id}-title`}
              className="mt-5 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[34px]"
            >
              {item.title}
            </h3>
            <p className="mt-2.5 text-[12.5px] font-bold uppercase tracking-[0.1em] text-flame">
              {item.kind}
            </p>
            <p className="mt-5 text-[15px] leading-[1.65] text-mute">{item.short}</p>

            <div className="mt-7">
              <h4 className="eyebrow text-mute">Задача</h4>
              <p className="mt-3 text-[15px] leading-[1.65] text-ink/85">{item.task}</p>
            </div>

            <div className="mt-7">
              <h4 className="eyebrow text-mute">Что сделали</h4>
              <ul className="mt-3 space-y-2.5">
                {item.solution.map((line) => (
                  <li key={line} className="flex gap-2.5 text-[14.5px] leading-[1.6] text-ink/85">
                    <Check className="mt-1 size-4 shrink-0 text-flame" strokeWidth={2.1} />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-3">
              {item.facts.map((fact) => (
                <div key={fact.label} className="bg-paper px-4 py-4">
                  <p className="font-display text-[19px] font-bold leading-none tracking-[-0.03em]">
                    {fact.value}
                  </p>
                  <p className="mt-2 text-[11.5px] leading-snug text-mute">{fact.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onWantSame(item)}
                className="btn btn-primary btn-arrow"
              >
                Хочу так же
                <ArrowUpRight className="size-[18px]" />
              </button>
              <button type="button" onClick={onClose} className="btn btn-line">
                Закрыть
              </button>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
