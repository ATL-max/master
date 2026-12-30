import { useEffect, useRef, useState, type FormEvent } from "react";

import { CONTACTS } from "@/data/content";
import type { LegalDocId } from "@/data/legal";
import { useCopy } from "@/lib/hooks";

import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Mail,
  MaxIcon,
  Phone,
  Pin,
  Send,
  VkIcon,
  WhatsApp,
} from "./icons";
import { Reveal } from "./Reveal";

type ContactProps = {
  order: { text: string } | null;
  onOpenLegal: (id: LegalDocId) => void;
};
type Errors = Partial<Record<"name" | "phone" | "consent", string>>;

function formatPhone(raw: string) {
  let digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("8")) digits = `7${digits.slice(1)}`;
  if (!digits.startsWith("7")) digits = `7${digits}`;

  let out = "+7";
  if (digits.length > 1) out += ` (${digits.slice(1, 4)}`;
  if (digits.length >= 5) out += `) ${digits.slice(4, 7)}`;
  if (digits.length >= 8) out += `-${digits.slice(7, 9)}`;
  if (digits.length >= 10) out += `-${digits.slice(9, 11)}`;
  return out;
}

export function Contact({ order, onOpenLegal }: ContactProps) {
  return (
    <section id="contact" className="section contact">
      <div className="shell contact-layout">
        <Reveal>
          <h2 className="display-section impressed">Обсудим проект?</h2>
          <p className="contact-intro">
            Расскажите, что нужно сделать и к какому сроку. Поможем выбрать материалы и подготовим смету.
          </p>
          <address className="channels">
            <a href={CONTACTS.phoneHref}>
              <Phone />
              {CONTACTS.phoneDisplay}
            </a>
            <a href={`mailto:${CONTACTS.email}`}>
              <Mail />
              {CONTACTS.email}
            </a>
            <a href={CONTACTS.telegramHref} target="_blank" rel="noopener noreferrer">
              <Send />
              Telegram {CONTACTS.telegram}
            </a>
            <a href={CONTACTS.whatsappHref} target="_blank" rel="noopener noreferrer">
              <WhatsApp />
              WhatsApp
            </a>
            <a href={CONTACTS.maxHref} target="_blank" rel="noopener noreferrer">
              <MaxIcon />
              MAX
            </a>
            <a href={CONTACTS.vkHref} target="_blank" rel="noopener noreferrer">
              <VkIcon />
              Группа ВКонтакте
            </a>
          </address>
          <div className="visit-us">
            <a href={CONTACTS.addressMapHref} target="_blank" rel="noopener noreferrer">
              <Pin />
              {CONTACTS.city} на Яндекс Картах <ArrowUpRight />
            </a>
            <p>
              <Clock />
              {CONTACTS.hours}
            </p>
          </div>
        </Reveal>
        <OrderForm order={order} onOpenLegal={onOpenLegal} />
      </div>
    </section>
  );
}

function buildDraft(form: { name: string; phone: string; contact: string; message: string }) {
  return [
    "Заявка с сайта А-Принт",
    ...(form.name.trim() ? [`Имя: ${form.name.trim()}`] : []),
    ...(form.phone.trim() ? [`Телефон: ${form.phone.trim()}`] : []),
    ...(form.contact.trim() ? [`Связь: ${form.contact.trim()}`] : []),
    "",
    form.message.trim() || "Хочу обсудить заказ и получить консультацию.",
  ].join("\n");
}

function OrderForm({ order, onOpenLegal }: ContactProps) {
  const [form, setForm] = useState({ name: "", phone: "", contact: "", message: "", consent: false });
  const [errors, setErrors] = useState<Errors>({});
  const [summary, setSummary] = useState("");
  const { status, copy } = useCopy();
  const sheet = useRef<HTMLDivElement>(null);
  const draft = encodeURIComponent(summary);

  useEffect(() => {
    if (!order) return;
    setSummary("");
    setErrors({});
    setForm((prev) => ({ ...prev, message: order.text }));
    // In portrait the order form is below the studio's contact details.
    if (window.matchMedia("(max-width: 900px)").matches) {
      const frame = requestAnimationFrame(() => sheet.current?.scrollIntoView());
      return () => cancelAnimationFrame(frame);
    }
  }, [order]);

  const change = <K extends keyof typeof form>(field: K, value: (typeof form)[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Errors = {};
    if (form.name.trim().length < 2) next.name = "Напишите, как к вам обращаться";
    if (form.phone.replace(/\D/g, "").length !== 11) next.phone = "Введите номер полностью";
    if (!form.consent) next.consent = "Нужно согласие на обработку данных";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      document.getElementById(`field-${first}`)?.focus();
      return;
    }

    setSummary(buildDraft(form));
    requestAnimationFrame(() => {
      const narrow = window.matchMedia("(max-width: 900px)").matches;
      sheet.current?.scrollIntoView({ block: narrow ? "start" : "nearest" });
      document.getElementById("draft-title")?.focus({ preventScroll: true });
    });
  };

  const edit = (clear: boolean) => {
    setSummary("");
    if (clear) setForm((prev) => ({ ...prev, message: "", consent: false }));
    requestAnimationFrame(() => document.getElementById("field-message")?.focus());
  };

  return (
    <div className="order-slip stock" ref={sheet}>
      {summary ? (
        <div>
          <h3 id="draft-title" tabIndex={-1}>
            Заявка собрана
          </h3>
          <p>Выберите, куда перейти, и подтвердите отправку сообщения в приложении.</p>
          <pre tabIndex={0} role="region" aria-label="Текст заявки">
            {summary}
          </pre>
          <div className="draft-tools">
            <button type="button" onClick={() => copy(summary)}>
              {status === "copied" ? <Check /> : <Copy />}
              <span role="status">{status === "copied" ? "Скопировано" : "Скопировать"}</span>
            </button>
            <button type="button" onClick={() => edit(false)}>
              Изменить
            </button>
          </div>
          {status === "failed" && <p role="alert">Выделите и скопируйте текст заявки вручную.</p>}
          <div className="draft-links">
            <a
              href={`${CONTACTS.whatsappHref}?text=${draft}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <WhatsApp /> В WhatsApp
            </a>
            <a
              href={CONTACTS.maxHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => copy(summary)}
              className="btn btn-ink btn-sm"
            >
              <MaxIcon /> Отправить в MAX
            </a>
            <a
              href={`${CONTACTS.telegramHref}?text=${draft}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-line btn-sm"
            >
              <Send /> В Telegram
            </a>
            <a
              href={`mailto:${CONTACTS.email}?subject=${encodeURIComponent("Заявка с сайта А-Принт")}&body=${draft}`}
              className="btn btn-line btn-sm"
            >
              <Mail /> На почту
            </a>
          </div>
          <p className="draft-max-hint">
            При переходе в MAX текст заявки копируется автоматически — просто вставьте его в чат.
          </p>
          <button type="button" className="restart-order" onClick={() => edit(true)}>
            Заполнить заново
          </button>
        </div>
      ) : (
        <form noValidate onSubmit={handleSubmit}>
          <h3>Оставить заявку</h3>
          <p>Подготовьте сообщение для WhatsApp, MAX, Telegram или почты.</p>
          <div className="order-fields">
            <div>
              <label htmlFor="field-name">Имя *</label>
              <input
                required
                id="field-name"
                name="name"
                autoComplete="name"
                placeholder="Иван"
                value={form.name}
                onChange={(e) => change("name", e.target.value)}
                className="field"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "error-name" : undefined}
              />
              {errors.name && (
                <p id="error-name" className="field-error">
                  {errors.name}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="field-phone">Телефон *</label>
              <input
                required
                id="field-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+7 (___) ___-__-__"
                value={form.phone}
                className="field"
                onChange={(e) => change("phone", formatPhone(e.target.value))}
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "error-phone" : undefined}
              />
              {errors.phone && (
                <p id="error-phone" className="field-error">
                  {errors.phone}
                </p>
              )}
            </div>
            <div className="col-span-full">
              <label htmlFor="field-contact">
                Telegram, MAX или почта <span>(необязательно)</span>
              </label>
              <input
                id="field-contact"
                name="contact"
                placeholder="@nickname или e-mail"
                className="field"
                value={form.contact}
                onChange={(e) => change("contact", e.target.value)}
              />
            </div>
            <div className="col-span-full">
              <label htmlFor="field-message">Комментарий или смета</label>
              <textarea
                id="field-message"
                name="message"
                rows={5}
                className="field"
                placeholder="Что изготовить, в каком количестве и к какому сроку?"
                value={form.message}
                onChange={(e) => change("message", e.target.value)}
              />
            </div>
            <div className="col-span-full">
              <div className="consent">
                <input
                  required
                  id="field-consent"
                  name="consent"
                  type="checkbox"
                  checked={form.consent}
                  onChange={(e) => change("consent", e.target.checked)}
                  aria-invalid={!!errors.consent}
                  aria-describedby={errors.consent ? "error-consent" : undefined}
                />
                <span>
                  <label htmlFor="field-consent">Согласен на обработку персональных данных</label> (
                  <button
                    type="button"
                    className="consent-link"
                    onClick={() => onOpenLegal("consent")}
                  >
                    согласие
                  </button>
                  ,{" "}
                  <button
                    type="button"
                    className="consent-link"
                    onClick={() => onOpenLegal("policy")}
                  >
                    политика конфиденциальности
                  </button>
                  )
                </span>
              </div>
              {errors.consent && (
                <p id="error-consent" className="field-error">
                  {errors.consent}
                </p>
              )}
            </div>
          </div>
          <div className="order-submit-group">
            <button type="submit" className="btn btn-ink w-full">
              Подготовить заявку <ArrowRight />
            </button>
            <a
              href={CONTACTS.maxHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                if (form.name.trim() || form.phone.trim() || form.contact.trim() || form.message.trim()) {
                  copy(buildDraft(form));
                }
              }}
              className="btn btn-line w-full"
            >
              <MaxIcon /> Отправить в MAX
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
