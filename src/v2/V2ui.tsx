import type { ReactNode } from "react";

import { cn } from "@/utils/cn";

/** Логотип для тёмной темы. */
export function V2Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        aria-hidden="true"
        className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-signal pb-[3px] text-[22px] font-extrabold leading-none tracking-[-0.08em] text-night"
      >
        А
      </span>
      <span className="flex flex-col">
        <span className="text-[17px] font-extrabold leading-none tracking-[-0.045em] text-white">
          А-ПРИНТ
        </span>
        <span className="mono mt-[5px] text-[8px] tracking-[0.22em] text-white/40">
          мастерская рекламы
        </span>
      </span>
    </span>
  );
}

type V2HeadProps = {
  label: string;
  title: ReactNode;
  text?: ReactNode;
  className?: string;
};

/** Заголовок раздела для тёмной темы: моно-метка + крупный заголовок + лид. */
export function V2Head({ label, title, text, className }: V2HeadProps) {
  return (
    <div
      className={cn(
        "grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end lg:gap-12",
        className,
      )}
    >
      <div>
        <p className="mono flex items-center gap-3 text-white/45">
          <span aria-hidden="true" className="h-px w-8 bg-signal" />
          <span className="text-signal">/ {label}</span>
        </p>
        <h2 className="mt-5 text-[clamp(1.9rem,4.2vw,3.5rem)] font-extrabold leading-[1.0] tracking-[-0.04em] text-white">
          {title}
        </h2>
      </div>
      {text ? (
        <p className="max-w-[470px] text-[15px] leading-[1.65] text-white/55 lg:justify-self-end lg:pb-1.5">
          {text}
        </p>
      ) : null}
    </div>
  );
}
