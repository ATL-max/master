import { useEffect, useState, type ReactNode } from "react";

import { CONTACTS } from "@/data/content";
import {
  SERVICE_ORDER,
  SERVICES,
  buildOrderText,
  formatMoney,
  getEstimate,
  termLabel,
  type CalcState,
  type OptionDef,
  type ServiceKey,
  type ToggleDef,
} from "@/data/pricing";
import { copyText } from "@/lib/clipboard";
import { cn } from "@/utils/cn";

import { ArrowUpRight, Check, Clock, Copy, Phone } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/* --- параметры услуг берём из единого справочника цен --- */
const NFC_CARRIER = SERVICES.nfc.params[0].options;
const NFC_QTY = SERVICES.nfc.params[1].options;
const SITE_TYPE = SERVICES.site.params[0].options;
const CARD_MATERIAL = SERVICES.cards.params[0].options;
const CARD_QTY = SERVICES.cards.params[1].options;
const NFC_DESIGN = SERVICES.nfc.toggles[0];
const CARD_DESIGN = SERVICES.cards.toggles[0];
const SITE_TOGGLES = SERVICES.site.toggles;

type CalculatorProps = {
  state: CalcState;
  onChange: (next: CalcState) => void;
  /** Передаёт текст заявки в форму обратной связи. */
  onOrder: (text: string) => void;
};

export function Calculator({ state, onChange, onOrder }: CalculatorProps) {
  const estimate = getEstimate(state);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const setNfc = (patch: Partial<CalcState["nfc"]>) =>
    onChange({ ...state, nfc: { ...state.nfc, ...patch } });
  const setSite = (patch: Partial<CalcState["site"]>) =>
    onChange({ ...state, site: { ...state.site, ...patch } });
  const setCards = (patch: Partial<CalcState["cards"]>) =>
    onChange({ ...state, cards: { ...state.cards, ...patch } });

  const toggleService = (key: ServiceKey) =>
    onChange({ ...state, [key]: { ...state[key], enabled: !state[key].enabled } });

  const siteSetters: Record<string, (value: boolean) => void> = {
    texts: (value) => setSite({ texts: value }),
    care: (value) => setSite({ care: value }),
    nfc: (value) => setSite({ nfc: value }),
  };

  const handleOrder = () => onOrder(buildOrderText(estimate, state));

  const handleCopy = async () => {
    setCopied(await copyText(buildOrderText(estimate, state)));
  };

  return (
    <section id="calc" className="relative bg-paper-2 py-20 md:py-28 xl:py-32">
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
      />

      <div className="shell relative">
        <Reveal>
          <SectionHeading
            num="05"
            label="Расчёт"
            title={
              <>
                Соберите смету
                <br className="hidden sm:block" />{" "} за минуту
              </>
            }
            text="Отметьте, что нужно, и выберите параметры. Сумма и срок пересчитаются сразу — без звонков и ожидания."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 md:mt-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-6">
          {/* --------------------------- настройки --------------------------- */}
          <Reveal>
            <div className="rounded-frame border border-ink/10 bg-paper p-5 sm:p-8">
              {/* на мобильных итог всегда на виду при выборе параметров */}
              <div className="sticky top-[72px] z-20 -mx-5 -mb-1 -mt-5 flex items-center justify-between gap-3 rounded-t-[27px] border-b border-white/10 bg-ink px-5 py-3.5 text-paper sm:-mx-8 sm:-mt-8 sm:px-8 lg:hidden">
                <span className="flex min-w-0 flex-col">
                  <span className="eyebrow text-[9px] text-paper/40">Итог</span>
                  <span className="mt-1 font-display text-[17px] font-bold leading-none tracking-[-0.03em]">
                    {estimate.empty ? "— ₽" : formatMoney(estimate.total)}
                  </span>
                </span>
                <span className="flex items-center gap-1.5 text-right text-[11px] font-semibold leading-tight text-paper/60">
                  <Clock className="size-3.5 shrink-0 text-flame" />
                  {estimate.empty ? "выберите услугу" : termLabel(estimate.days)}
                </span>
              </div>

              <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
                <div>
                  <p className="eyebrow text-mute">Шаг 1</p>
                  <h3 className="mt-2 font-display text-[19px] font-bold leading-tight tracking-[-0.025em] sm:text-[23px]">
                    Что нужно сделать?
                  </h3>
                </div>
                <p className="text-[12.5px] text-mute">Можно выбрать несколько услуг</p>
              </div>

              <div role="group" aria-label="Выбор услуг" className="mt-5 grid gap-2.5 sm:grid-cols-3">
                {SERVICE_ORDER.map((key) => {
                  const service = SERVICES[key];
                  const enabled = state[key].enabled;
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={enabled}
                      onClick={() => toggleService(key)}
                      className={cn(
                        "flex cursor-pointer flex-col gap-1 rounded-2xl border p-4 text-left transition-all duration-300 hover:-translate-y-0.5",
                        enabled
                          ? "border-ink bg-ink text-paper shadow-[0_24px_44px_-30px_rgba(20,19,15,0.9)]"
                          : "border-ink/15 text-ink hover:border-ink/45",
                      )}
                    >
                      <span className="flex items-center justify-between gap-3">
                        <span className="font-display text-[15px] font-bold leading-none tracking-[-0.02em]">
                          {service.label}
                        </span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            "grid size-6 shrink-0 place-items-center rounded-full border transition-colors duration-300",
                            enabled ? "border-flame bg-flame text-white" : "border-ink/20 text-transparent",
                          )}
                        >
                          <Check className="size-3.5" strokeWidth={2.3} />
                        </span>
                      </span>
                      <span
                        className={cn(
                          "text-[12px] leading-snug",
                          enabled ? "text-paper/55" : "text-mute",
                        )}
                      >
                        {service.short}
                      </span>
                      <span
                        className={cn(
                          "mt-1.5 text-[12px] font-bold",
                          enabled ? "text-flame" : "text-ink/70",
                        )}
                      >
                        {service.priceFrom}
                      </span>
                    </button>
                  );
                })}
              </div>

              {estimate.empty ? (
                <div className="mt-6 rounded-2xl border border-dashed border-ink/25 px-5 py-9 text-center">
                  <p className="font-display text-[17px] font-bold tracking-[-0.02em]">
                    Пока ничего не выбрано
                  </p>
                  <p className="mx-auto mt-2 max-w-[380px] text-[13.5px] leading-relaxed text-mute">
                    Отметьте одну или несколько услуг — смета справа пересчитается сразу.
                  </p>
                </div>
              ) : (
                <div className="mt-7 space-y-7">
                  {state.nfc.enabled ? (
                    <Block title="NFC-метки" hint="программируем и тестируем сами">
                      <ParamGroup
                        label="Носитель"
                        options={NFC_CARRIER}
                        value={state.nfc.carrier}
                        onChange={(value) => setNfc({ carrier: value })}
                      />
                      <ParamGroup
                        label="Тираж"
                        options={NFC_QTY}
                        value={state.nfc.qty}
                        onChange={(value) => setNfc({ qty: value })}
                      />
                      <ToggleRow
                        toggle={NFC_DESIGN}
                        checked={state.nfc.design}
                        onChange={(value) => setNfc({ design: value })}
                      />
                    </Block>
                  ) : null}

                  {state.site.enabled ? (
                    <Block title="Сайт" hint="дизайн, вёрстка, запуск">
                      <ParamGroup
                        label="Формат"
                        options={SITE_TYPE}
                        value={state.site.type}
                        onChange={(value) => setSite({ type: value })}
                      />
                      <div className="flex flex-col gap-2.5">
                        {SITE_TOGGLES.map((toggle) => (
                          <ToggleRow
                            key={toggle.id}
                            toggle={toggle}
                            checked={state.site[toggle.id as "texts" | "care" | "nfc"]}
                            onChange={siteSetters[toggle.id]}
                          />
                        ))}
                      </div>
                    </Block>
                  ) : null}

                  {state.cards.enabled ? (
                    <Block title="Визитки" hint="печать на плотном картоне">
                      <ParamGroup
                        label="Материал"
                        options={CARD_MATERIAL}
                        value={state.cards.material}
                        onChange={(value) => setCards({ material: value })}
                      />
                      <ParamGroup
                        label="Тираж"
                        options={CARD_QTY}
                        value={state.cards.qty}
                        onChange={(value) => setCards({ qty: value })}
                      />
                      <ToggleRow
                        toggle={CARD_DESIGN}
                        checked={state.cards.design}
                        onChange={(value) => setCards({ design: value })}
                      />
                    </Block>
                  ) : null}
                </div>
              )}

              <p className="mt-7 border-t border-ink/10 pt-5 text-[12.5px] leading-relaxed text-mute">
                Расчёт предварительный: он не учитывает нестандартные форматы и срочность. Точную
                смету присылаем после короткого брифа и фиксируем в договоре.
              </p>
            </div>
          </Reveal>

          {/* ----------------------------- смета ----------------------------- */}
          <Reveal delay={110} className="h-full">
            <aside className="relative overflow-hidden rounded-frame bg-ink p-6 text-paper sm:p-8 lg:sticky lg:top-[96px]">
              <div aria-hidden="true" className="noise" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full bg-flame/25 blur-[70px]"
              />

              <div className="relative flex items-center justify-between gap-4">
                <p className="eyebrow text-paper/45">Предварительная смета</p>
                <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-flame">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-flame" />
                  онлайн
                </span>
              </div>

              {estimate.empty ? (
                <div className="relative mt-6">
                  <p className="font-display text-[38px] font-bold leading-none tracking-[-0.04em] text-paper/25">
                    — ₽
                  </p>
                  <p className="mt-4 max-w-[320px] text-[14px] leading-relaxed text-paper/55">
                    Выберите услуги слева, и здесь появится расчёт: состав работ, стоимость и срок.
                  </p>
                </div>
              ) : (
                <>
                  <p className="relative mt-6 font-display text-[38px] font-bold leading-none tracking-[-0.04em] sm:text-[46px]">
                    {formatMoney(estimate.total)}
                  </p>

                  <div className="relative mt-6 space-y-3 border-t border-white/12 pt-5">
                    {estimate.lines.map((line) => (
                      <div
                        key={line.label}
                        className="flex items-start justify-between gap-4 text-[13px] leading-snug"
                      >
                        <span
                          className={cn(
                            "max-w-[72%]",
                            line.amount < 0 ? "text-flame" : "text-paper/60",
                          )}
                        >
                          {line.label}
                        </span>
                        <span
                          className={cn(
                            "whitespace-nowrap font-bold",
                            line.amount < 0 ? "text-flame" : "text-paper",
                          )}
                        >
                          {line.amount < 0
                            ? `− ${formatMoney(Math.abs(line.amount))}`
                            : formatMoney(line.amount)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {estimate.enabledCount < 2 ? (
                    <p className="relative mt-5 rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-3 text-[12px] leading-snug text-paper/55">
                      Добавьте вторую услугу — и мы дадим скидку 5% на весь заказ.
                    </p>
                  ) : null}

                  <div className="relative mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-white/12 pt-5 text-[13px] text-paper/60">
                    <Clock className="size-4 shrink-0 text-flame" />
                    <span>Срок:</span>
                    <span className="font-bold text-paper">{termLabel(estimate.days)}</span>
                  </div>

                  <div className="relative mt-6 flex items-center gap-2.5">
                    <a
                      href="#contact"
                      onClick={handleOrder}
                      className="btn btn-primary btn-arrow flex-1"
                    >
                      Оформить заявку
                      <ArrowUpRight className="size-[18px]" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      aria-label={copied ? "Смета скопирована" : "Скопировать смету"}
                      title="Скопировать смету"
                      className="grid size-[50px] shrink-0 cursor-pointer place-items-center rounded-full border border-white/25 text-paper transition-colors duration-200 hover:bg-paper hover:text-ink"
                    >
                      {copied ? (
                        <Check className="size-5 text-emerald-400" strokeWidth={2.2} />
                      ) : (
                        <Copy className="size-5" />
                      )}
                    </button>
                  </div>

                  <p className="relative mt-4 text-[12px] leading-relaxed text-paper/40">
                    Точную смету и макет пришлём до оплаты. Цены на сайте — не публичная оферта.
                  </p>
                  <p className="sr-only" role="status" aria-live="polite">
                    {copied ? "Смета скопирована в буфер обмена" : ""}
                  </p>
                </>
              )}

              <div className="relative mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/12 pt-5 text-[12.5px] text-paper/50">
                <span>Нужна помощь с выбором?</span>
                <a
                  href={CONTACTS.phoneHref}
                  className="link-underline text-paper transition-colors duration-200 hover:text-flame"
                >
                  <Phone className="size-4" />
                  {CONTACTS.phoneDisplay}
                </a>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------- вспомогательные части ------------------------- */

function Block({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="border-t border-ink/10 pt-6 first:border-t-0 first:pt-0">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <h4 className="flex items-center gap-2 font-display text-[15px] font-bold leading-none tracking-[-0.015em]">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-flame" />
          {title}
        </h4>
        {hint ? <span className="text-[12px] text-mute">{hint}</span> : null}
      </div>
      <div className="mt-4 space-y-4">{children}</div>
    </div>
  );
}

function ParamGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: OptionDef[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <p className="eyebrow text-[10px] text-mute">{label}</p>
      <div role="group" aria-label={label} className="mt-2.5 flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={value === option.id}
            onClick={() => onChange(option.id)}
            className="chip"
          >
            <span>{option.label}</span>
            {option.hint ? <small>{option.hint}</small> : null}
          </button>
        ))}
      </div>
    </div>
  );
}

function ToggleRow({
  toggle,
  checked,
  onChange,
}: {
  toggle: ToggleDef;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-ink/10 bg-[#f8f4ee] px-4 py-3.5">
      <div className="min-w-0">
        <p className="text-[14px] font-bold leading-snug">
          {toggle.label}
          <span className="ml-2 whitespace-nowrap text-flame">+ {formatMoney(toggle.price)}</span>
        </p>
        {toggle.hint ? (
          <p className="mt-1 text-[12.5px] leading-snug text-mute">{toggle.hint}</p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={toggle.label}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative h-[28px] w-[50px] shrink-0 cursor-pointer rounded-full transition-colors duration-300",
          checked ? "bg-flame" : "bg-ink/15",
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "absolute left-[3px] top-[3px] block size-[22px] rounded-full bg-white shadow-[0_2px_6px_rgba(20,19,15,0.25)] transition-transform duration-300",
            checked && "translate-x-[22px]",
          )}
        />
      </button>
    </div>
  );
}
