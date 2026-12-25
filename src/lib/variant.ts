import type { CaseItem } from "@/data/content";
import type { CalcState, ServiceKey } from "@/data/pricing";

/** Ключ варианта дизайна: v1 — «бумага» (вариант A), v2 — тёмный «техно» (вариант B). */
export type VariantKey = "v1" | "v2";

export type OrderDraft = { text: string; nonce: number };

/** Пропсы основного сайта (вариант A). */
export type SiteProps = {
  calcState: CalcState;
  onCalcChange: (state: CalcState) => void;
  /** Черновик заявки из калькулятора. */
  order: OrderDraft | null;
  onOrder: (text: string) => void;
  /** Клик «Рассчитать» в карточке услуги. */
  onPickService: (key: ServiceKey) => void;
  /** «Хочу так же» в кейсе. */
  onApplyCase: (item: CaseItem) => void;
};

/** Пропсы альтернативного варианта B: те же данные плюс переключатель дизайна. */
export type VariantProps = SiteProps & {
  variant: VariantKey;
  onVariant: (variant: VariantKey) => void;
};
