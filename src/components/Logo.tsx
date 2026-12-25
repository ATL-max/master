import { cn } from "@/utils/cn";

/** Логотип мастерской. Цвет наследуется от родителя (currentColor). */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        aria-hidden="true"
        className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-flame pb-[3px] font-display text-[22px] font-extrabold leading-none tracking-[-0.06em] text-ink"
      >
        А
      </span>
      <span className="flex flex-col">
        <span className="font-display text-[17px] font-extrabold leading-none tracking-[-0.05em]">
          А-ПРИНТ
        </span>
        <span className="mt-[5px] text-[8.5px] font-bold uppercase leading-none tracking-[0.2em] opacity-60">
          мастерская рекламы
        </span>
      </span>
    </span>
  );
}
