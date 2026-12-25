import type { CaseItem } from "@/data/content";
import type { CalcState, ServiceKey } from "@/data/pricing";

export type OrderDraft = { text: string; nonce: number };

/** Общие пропсы основного макета сайта. */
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
