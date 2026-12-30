import { CONTACTS } from "@/data/content";
import {
  SERVICE_ORDER,
  SERVICES,
  buildOrderText,
  formatMoney,
  getEstimate,
  termLabel,
  type CalcState,
  type ServiceKey,
} from "@/data/pricing";
import { useCopy } from "@/lib/hooks";

import { ArrowRight, Check, Clock, Copy } from "./icons";
import { PrintStar } from "./Logo";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type CalculatorProps = {
  state: CalcState;
  onChange: (next: CalcState) => void;
  onOrder: (text: string) => void;
};

export function Calculator({ state, onChange, onOrder }: CalculatorProps) {
  const estimate = getEstimate(state);
  const summary = buildOrderText(estimate, state);
  const { status, copy } = useCopy();

  const update = (service: ServiceKey, field: string, value: boolean | string) =>
    onChange({ ...state, [service]: { ...state[service], [field]: value } });

  return (
    <section id="calc" className="section quote stock">
      <div className="shell">
        <Reveal>
          <SectionHeading
            title="Расчёт стоимости"
            text="Выберите услуги и параметры заказа. Стоимость и срок обновятся сразу."
          />
        </Reveal>
        <div className="quote-layout">
          <div className="quote-settings">
            <a className="quote-bar" href="#estimate">
              {estimate.empty ? (
                "Выберите услугу"
              ) : (
                <>
                  <strong>Итого: {formatMoney(estimate.total)}</strong>{" "}
                  <span>{termLabel(estimate.days)}</span>
                </>
              )}
              <ArrowRight />
            </a>
            <div className="service-picker" role="group" aria-label="Выбор услуг">
              {SERVICE_ORDER.map((key) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={state[key].enabled}
                  onClick={() => update(key, "enabled", !state[key].enabled)}
                >
                  <span className="option-check">
                    <Check />
                  </span>
                  <strong>{SERVICES[key].label}</strong>
                  <small>{SERVICES[key].priceFrom}</small>
                </button>
              ))}
            </div>
            {SERVICE_ORDER.map((key) => {
              const selection: Record<string, boolean | string> = state[key];
              if (!selection.enabled) return null;
              const { label, params, toggles } = SERVICES[key];
              return (
                <fieldset className="quote-part" key={key}>
                  <legend>{label}</legend>
                  {params.map((param) => (
                    <div key={param.id} className="quote-param">
                      <p className="eyebrow">{param.label}</p>
                      <div className="flex flex-wrap gap-2" role="group" aria-label={param.label}>
                        {param.options.map(({ id, label, hint }) => (
                          <button
                            type="button"
                            key={id}
                            className="quote-choice"
                            aria-pressed={selection[param.id] === id}
                            onClick={() => update(key, param.id, id)}
                          >
                            {label}
                            {hint && <small>{hint}</small>}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                  {toggles.map(({ id, label, hint, price }) => (
                    <button
                      key={id}
                      type="button"
                      role="switch"
                      aria-checked={!!selection[id]}
                      aria-label={label}
                      className="quote-extra"
                      onClick={() => update(key, id, !selection[id])}
                    >
                      <span className="option-check">
                        <Check />
                      </span>
                      <span>
                        {label}
                        {hint && <small>{hint}</small>}
                      </span>
                      <strong>+ {formatMoney(price)}</strong>
                    </button>
                  ))}
                </fieldset>
              );
            })}
            {estimate.empty && (
              <p className="empty-order">Отметьте одну или несколько услуг, чтобы увидеть расчёт.</p>
            )}
            <p className="estimate-note">
              Для нестандартного формата или срочного заказа стоимость уточним отдельно. Цены на печать и
              минимальные суммы заказов смотрите в <a href="#print">прейскуранте</a>.
            </p>
          </div>

          <aside className="estimate ink-board" id="estimate" aria-label="Предварительная смета">
            <h3>
              <PrintStar /> Предварительная смета <PrintStar />
            </h3>
            <p className="estimate-total" aria-live="polite" aria-atomic="true">
              <span className="sr-only">Итого: </span>
              {formatMoney(estimate.total)}
            </p>
            {estimate.empty ? (
              <p className="empty-order">Здесь появятся состав заказа, цена и срок.</p>
            ) : (
              <>
                <dl className="estimate-items">
                  {estimate.lines.map(({ label, amount }) => (
                    <div key={label} className={amount < 0 ? "discount" : undefined}>
                      <dt>{label}</dt>
                      <dd>{formatMoney(amount)}</dd>
                    </div>
                  ))}
                </dl>
                {estimate.enabledCount < 2 && (
                  <p className="discount-tip">
                    Добавьте вторую услугу и получите скидку 5% на весь заказ.
                  </p>
                )}
                <p className="production-time">
                  <Clock /> Срок: <strong>{termLabel(estimate.days)}</strong>
                </p>
                <div className="estimate-actions">
                  <a href="#contact" onClick={() => onOrder(summary)} className="btn btn-primary">
                    Оформить заявку
                    <ArrowRight />
                  </a>
                  <button
                    type="button"
                    onClick={() => copy(summary)}
                    title="Скопировать смету"
                    aria-label={status === "copied" ? "Смета скопирована" : "Скопировать смету"}
                  >
                    {status === "copied" ? <Check /> : <Copy />}
                  </button>
                </div>
                <p role="status" className="copy-feedback">
                  {status === "copied" && "Смета скопирована"}
                  {status === "failed" && "Не удалось скопировать. Выделите текст сметы вручную."}
                </p>
              </>
            )}
            <p className="estimate-help">
              Нужна помощь? <a href={CONTACTS.phoneHref}>{CONTACTS.phoneDisplay}</a>
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
