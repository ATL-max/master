import { useState } from "react";

import VariantOne from "@/VariantOne";
import type { CaseItem } from "@/data/content";
import {
  DEFAULT_STATE,
  stateForServices,
  type CalcState,
  type ServiceKey,
} from "@/data/pricing";
import type { OrderDraft, SiteProps } from "@/lib/variant";

/**
 * Точка входа сайта мастерской рекламы «А-Принт».
 *
 * Опубликован вариант A — тёплый «бумажный» стиль с сигнальным оранжевым.
 * Альтернативный тёмный дизайн (вариант B) лежит в `src/v2` и в сборку не
 * попадает: его подключает только собственный `VariantTwo.tsx`.
 */
export default function App() {
  const [calcState, setCalcState] = useState<CalcState>(DEFAULT_STATE);
  const [order, setOrder] = useState<OrderDraft | null>(null);

  /** Клик «Рассчитать» в карточке услуги: включаем только её. */
  const pickService = (key: ServiceKey) => setCalcState(stateForServices([key]));

  /** «Хочу так же» из кейса: подставляем услуги и материалы проекта. */
  const applyCase = (item: CaseItem) =>
    setCalcState(stateForServices(item.calcKeys, item.preset));

  /** «Оформить заявку» из калькулятора: передаём смету в форму. */
  const handleOrder = (text: string) => setOrder({ text, nonce: Date.now() });

  const site: SiteProps = {
    calcState,
    onCalcChange: setCalcState,
    order,
    onOrder: handleOrder,
    onPickService: pickService,
    onApplyCase: applyCase,
  };

  return <VariantOne {...site} />;
}
