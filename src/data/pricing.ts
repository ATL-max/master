/* ------------------------------------------------------------------ */
/*  Логика калькулятора: цены, состав сметы, сроки                     */
/* ------------------------------------------------------------------ */

export type ServiceKey = "nfc" | "site" | "cards";

export type OptionDef = { id: string; label: string; hint?: string };
export type ParamDef = { id: string; label: string; options: OptionDef[] };
export type ToggleDef = { id: string; label: string; hint?: string; price: number };

export type ServiceDef = {
  label: string;
  short: string;
  priceFrom: string;
  params: ParamDef[];
  toggles: ToggleDef[];
};

export const SERVICES: Record<ServiceKey, ServiceDef> = {
  nfc: {
    label: "NFC-метки",
    short: "карточки, наклейки, стенды",
    priceFrom: "от 99 ₽/шт",
    params: [
      {
        id: "carrier",
        label: "Носитель",
        options: [
          { id: "card", label: "Карточка", hint: "PVC, 85×54 мм" },
          { id: "sticker", label: "Наклейка", hint: "Ø 30 мм" },
          { id: "stand", label: "Стенд на стол", hint: "акрил, на подставке" },
        ],
      },
      {
        id: "qty",
        label: "Тираж",
        options: [
          { id: "10", label: "10 шт" },
          { id: "50", label: "50 шт" },
          { id: "100", label: "100 шт", hint: "выгоднее" },
          { id: "300", label: "300 шт", hint: "лучшая цена" },
        ],
      },
    ],
    toggles: [
      {
        id: "design",
        label: "Дизайн макета с нуля",
        hint: "Если нет готового файла",
        price: 1500,
      },
    ],
  },
  site: {
    label: "Сайт",
    short: "визитка, лендинг, каталог",
    priceFrom: "от 39 900 ₽",
    params: [
      {
        id: "type",
        label: "Формат сайта",
        options: [
          { id: "visit", label: "Сайт-визитка", hint: "3–5 экранов" },
          { id: "landing", label: "Лендинг", hint: "6–9 экранов" },
          { id: "catalog", label: "Сайт-каталог", hint: "до 50 позиций" },
        ],
      },
    ],
    toggles: [
      {
        id: "texts",
        label: "Тексты и структура",
        hint: "Напишем вместе с дизайном",
        price: 9900,
      },
      {
        id: "care",
        label: "Хостинг и домен на год",
        hint: "Настроим и оплатим за вас",
        price: 4900,
      },
      {
        id: "nfc",
        label: "Связка с NFC-метками и QR",
        hint: "Ссылки, редиректы, проверка",
        price: 2900,
      },
    ],
  },
  cards: {
    label: "Визитки",
    short: "печать, дизайн, NFC внутри",
    priceFrom: "от 2 900 ₽ / 100 шт",
    params: [
      {
        id: "material",
        label: "Материал",
        options: [
          { id: "standard", label: "Стандарт", hint: "картон 300 г/м², матовая ламинация" },
          { id: "designer", label: "Дизайнерский картон", hint: "тактильная бумага, пантон" },
          { id: "nfc", label: "С NFC-чипом", hint: "визитка открывает сайт" },
        ],
      },
      {
        id: "qty",
        label: "Тираж",
        options: [
          { id: "100", label: "100 шт" },
          { id: "300", label: "300 шт" },
          { id: "500", label: "500 шт" },
          { id: "1000", label: "1000 шт", hint: "лучшая цена" },
        ],
      },
    ],
    toggles: [
      {
        id: "design",
        label: "Дизайн визитки с нуля",
        hint: "Двусторонний макет",
        price: 1500,
      },
    ],
  },
};

export const SERVICE_ORDER: ServiceKey[] = ["nfc", "site", "cards"];

/* ------------------------------- цены ------------------------------ */

const NFC_PRICES: Record<string, Record<string, number>> = {
  card: { "10": 690, "50": 450, "100": 290, "300": 219 },
  sticker: { "10": 390, "50": 219, "100": 149, "300": 99 },
  stand: { "10": 1190, "50": 890, "100": 690, "300": 590 },
};
const NFC_NAMES: Record<string, string> = {
  card: "NFC-карточки",
  sticker: "NFC-наклейки",
  stand: "NFC-стенды",
};

const SITE_TYPES: Record<string, { label: string; price: number; days: number }> = {
  visit: { label: "Сайт-визитка под ключ", price: 39900, days: 7 },
  landing: { label: "Лендинг под ключ", price: 64900, days: 10 },
  catalog: { label: "Сайт-каталог под ключ", price: 109900, days: 20 },
};

const CARD_PRICES: Record<string, Record<string, number>> = {
  standard: { "100": 2900, "300": 5700, "500": 7900, "1000": 12900 },
  designer: { "100": 3900, "300": 8900, "500": 13900, "1000": 24900 },
  nfc: { "100": 6900, "300": 15900, "500": 25900, "1000": 46900 },
};
const CARD_NAMES: Record<string, string> = {
  standard: "Визитки, стандарт",
  designer: "Визитки, дизайнерский картон",
  nfc: "Визитки со встроенным NFC",
};

export const COMPLEX_DISCOUNT = 0.05;

/* ------------------------------ состояние -------------------------- */

export type CalcState = {
  nfc: { enabled: boolean; carrier: string; qty: string; design: boolean };
  site: { enabled: boolean; type: string; texts: boolean; care: boolean; nfc: boolean };
  cards: { enabled: boolean; material: string; qty: string; design: boolean };
};

export const DEFAULT_STATE: CalcState = {
  nfc: { enabled: true, carrier: "card", qty: "100", design: false },
  site: { enabled: false, type: "visit", texts: false, care: false, nfc: false },
  cards: { enabled: false, material: "standard", qty: "100", design: false },
};

export type CalcPreset = {
  nfc?: Partial<CalcState["nfc"]>;
  site?: Partial<CalcState["site"]>;
  cards?: Partial<CalcState["cards"]>;
};

/** Состояние калькулятора, в котором включены только переданные услуги. */
export function stateForServices(keys: ServiceKey[], preset: CalcPreset = {}): CalcState {
  return {
    nfc: { ...DEFAULT_STATE.nfc, enabled: keys.includes("nfc"), ...preset.nfc },
    site: { ...DEFAULT_STATE.site, enabled: keys.includes("site"), ...preset.site },
    cards: { ...DEFAULT_STATE.cards, enabled: keys.includes("cards"), ...preset.cards },
  };
}

/* ------------------------------- смета ----------------------------- */

export type EstimateLine = { label: string; amount: number };
export type Estimate = {
  lines: EstimateLine[];
  subtotal: number;
  discount: number;
  total: number;
  days: number;
  enabledCount: number;
  empty: boolean;
};

const money = new Intl.NumberFormat("ru-RU");

export function formatMoney(value: number): string {
  return `${money.format(Math.round(value))} ₽`;
}

export function plural(n: number, one: string, few: string, many: string): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

export function termLabel(days: number): string {
  return `до ${days} ${plural(days, "рабочего дня", "рабочих дней", "рабочих дней")}`;
}

export function getEstimate(state: CalcState): Estimate {
  const lines: EstimateLine[] = [];
  let days = 0;
  let enabledCount = 0;

  if (state.nfc.enabled) {
    enabledCount += 1;
    const { carrier, qty, design } = state.nfc;
    const unit = NFC_PRICES[carrier]?.[qty] ?? 0;
    lines.push({
      label: `${NFC_NAMES[carrier] ?? "NFC-метки"} · ${qty} шт × ${formatMoney(unit)}`,
      amount: unit * Number(qty),
    });
    if (design) lines.push({ label: "Дизайн макета с нуля", amount: 1500 });
    days = Math.max(days, 4 + (design ? 2 : 0));
  }

  if (state.site.enabled) {
    enabledCount += 1;
    const { type, texts, care, nfc } = state.site;
    const site = SITE_TYPES[type] ?? SITE_TYPES.visit;
    lines.push({ label: site.label, amount: site.price });
    if (texts) lines.push({ label: "Тексты и структура", amount: 9900 });
    if (care) lines.push({ label: "Хостинг и домен на год", amount: 4900 });
    if (nfc) lines.push({ label: "Связка с NFC-метками и QR", amount: 2900 });
    days = Math.max(days, site.days + (texts ? 3 : 0));
  }

  if (state.cards.enabled) {
    enabledCount += 1;
    const { material, qty, design } = state.cards;
    lines.push({
      label: `${CARD_NAMES[material] ?? "Визитки"} · ${qty} шт`,
      amount: CARD_PRICES[material]?.[qty] ?? 0,
    });
    if (design) lines.push({ label: "Дизайн визитки с нуля", amount: 1500 });
    days = Math.max(
      days,
      4 + (design ? 2 : 0) + (material === "designer" ? 2 : 0) + (material === "nfc" ? 2 : 0),
    );
  }

  const subtotal = lines.reduce((sum, line) => sum + line.amount, 0);
  const discount = enabledCount >= 2 ? Math.round((subtotal * COMPLEX_DISCOUNT) / 100) * 100 : 0;
  if (discount > 0) lines.push({ label: "Скидка за комплекс · 5%", amount: -discount });

  return {
    lines,
    subtotal,
    discount,
    total: subtotal - discount,
    days,
    enabledCount,
    empty: enabledCount === 0,
  };
}

/** Текст заявки для формы обратной связи. */
export function buildOrderText(estimate: Estimate, state: CalcState): string {
  const rows = estimate.lines.map((line) => `• ${line.label}: ${formatMoney(line.amount)}`);
  const head = "Здравствуйте! Хочу заказать:";
  const tail = [`Итого: ${formatMoney(estimate.total)}`, `Срок: ${termLabel(estimate.days)}`];
  const services = SERVICE_ORDER.filter((key) => state[key].enabled).map((key) => SERVICES[key].label);
  return [
    head,
    ...rows,
    "",
    ...tail,
    `Услуги: ${services.join(", ")}`,
    "Пришлите, пожалуйста, точную смету и макет.",
  ].join("\n");
}
