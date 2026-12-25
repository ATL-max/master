import type { VariantKey } from "@/lib/variant";
import { cn } from "@/utils/cn";

type VariantSwitchProps = {
  value: VariantKey;
  onChange: (variant: VariantKey) => void;
  /** on-light — для светлого фона, on-dark — для тёмного */
  tone: "on-light" | "on-dark";
  className?: string;
};

const OPTIONS: { key: VariantKey; num: string; hint: string }[] = [
  { key: "v1", num: "1", hint: "Вариант 1 — тёплый, «бумажный» стиль" },
  { key: "v2", num: "2", hint: "Вариант 2 — тёмный, технологичный стиль" },
];

/** Переключатель вариантов дизайна, чтобы можно было сравнить два концепта. */
export function VariantSwitch({ value, onChange, tone, className }: VariantSwitchProps) {
  return (
    <div
      role="group"
      aria-label="Вариант дизайна"
      className={cn(
        "vswitch",
        tone === "on-dark" && "vswitch--on-dark",
        className,
      )}
    >
      <span aria-hidden="true" className="vswitch-label">
        вариант
      </span>
      {OPTIONS.map((option) => (
        <button
          key={option.key}
          type="button"
          title={option.hint}
          aria-label={option.hint}
          aria-pressed={value === option.key}
          onClick={() => onChange(option.key)}
          className="vswitch-btn"
        >
          {option.num}
        </button>
      ))}
    </div>
  );
}
