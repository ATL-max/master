import type { ReactNode } from "react";

import { cn } from "@/utils/cn";

type SectionHeadingProps = {
  num: string;
  label: string;
  title: ReactNode;
  text?: ReactNode;
  /** "light" — для тёмных секций */
  tone?: "dark" | "light";
  className?: string;
  titleClassName?: string;
};

export function SectionHeading({
  num,
  label,
  title,
  text,
  tone = "dark",
  className,
  titleClassName,
}: SectionHeadingProps) {
  const light = tone === "light";
  return (
    <div
      className={cn(
        "grid gap-6 lg:grid-cols-[minmax(0,1.28fr)_minmax(0,0.72fr)] lg:items-end lg:gap-12",
        className,
      )}
    >
      <div>
        <div className="flex items-center gap-3">
          <span className="eyebrow text-flame">{num}</span>
          <span className={cn("h-px w-8", light ? "bg-paper/25" : "bg-ink/20")} />
          <span className={cn("eyebrow", light ? "text-paper/60" : "text-mute")}>{label}</span>
        </div>
        <h2
          className={cn(
            "display-section mt-6",
            light ? "text-paper" : "text-ink",
            titleClassName,
          )}
        >
          {title}
        </h2>
      </div>
      {text ? (
        <p
          className={cn(
            "max-w-[470px] text-[15px] leading-[1.65] lg:justify-self-end lg:pb-1.5",
            light ? "text-paper/60" : "text-mute",
          )}
        >
          {text}
        </p>
      ) : null}
    </div>
  );
}
