import { useEffect, useRef, useState, type FormEvent } from "react";

import { CONTACTS } from "@/data/content";
import { copyText } from "@/lib/clipboard";
import { cn } from "@/utils/cn";

import { ArrowUpRight, Check, Clock, Copy, Mail, Phone, Pin, Send, WhatsApp } from "./icons";
import { Reveal } from "./Reveal";

type ContactProps = {
  /** Черновик заявки из калькулятора. nonce меняется при каждом нажатии. */
  order: { text: string; nonce: number } | null;
};

type FormState = {
  name: string;
  phone: string;
  contact: string;
  message: string;
  consent: boolean;
};

type Errors = Partial<Record<"name" | "phone" | "consent", string>>;

/** Маска телефона: +7 (999) 123-45-67 */
function formatPhone(raw: string): string {
  const cleaned = raw.replace(/\D/g, "");
  if (cleaned === "") return "";

  let digits = cleaned;
  if (digits.startsWith("8")) digits = `7${digits.slice(1)}`;
  if (!digits.startsWith("7")) digits = `7${digits}`;
  digits = digits.slice(0, 11);

  let out = "+7";
  if (digits.length > 1) out += ` (${digits.slice(1, 4)}`;
  if (digits.length >= 5) out += `) ${digits.slice(4, 7)}`;
  if (digits.length >= 8) out += `-${digits.slice(7, 9)}`;
  if (digits.length >= 10) out += `-${digits.slice(9, 11)}`;
  return out;
}

export function Contact({ order }: ContactProps) {
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    contact: "",
    message: "",
    consent: false,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const sentSummary = useRef("");
  const resultRef = useRef<HTMLDivElement>(null);

  // подставляем смету из калькулятора
  useEffect(() => {
    if (!order) return;
    setSent(false);
    setErrors({});
    setForm((prev) => ({ ...prev, message: order.text }));
  }, [order]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key === "name") setErrors((prev) => ({ ...prev, name: undefined }));
    if (key === "phone") setErrors((prev) => ({ ...prev, phone: undefined }));
    if (key === "consent") setErrors((prev) => ({ ...prev, consent: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const digits = form.phone.replace(/\D/g, "");
    const next: Errors = {};

    if (form.name.trim().length < 2) next.name = "Напишите, как к вам обращаться";
    if (digits.length !== 11) next.phone = "Введите телефон в формате +7 (___) ___-__-__";
    if (!form.consent) next.consent = "Нужно согласие на обработку данных";

    setErrors(next);

    const first = next.name ? "name" : next.phone ? "phone" : next.consent ? "consent" : null;
    if (first) {
      document.getElementById(`field-${first}`)?.focus();
      return;
    }

    // Текст заявки: имя, контакты и комментарий (или смета из калькулятора)
    sentSummary.current = [
      "Заявка с сайта А-Принт",
      `Имя: ${form.name.trim()}`,
      `Телефон: ${form.phone}`,
      form.contact.trim() ? `Связь: ${form.contact.trim()}` : null,
      "",
      form.message.trim() || "Хочу обсудить заказ и получить консультацию.",
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

    // onSubmit: здесь подключается отправка на сервер (fetch) или CRM.
    setSent(true);
    window.requestAnimationFrame(() => resultRef.current?.focus());
  };

  const resetForm = () => {
    setSent(false);
    setForm((prev) => ({ ...prev, message: "", consent: false }));
    window.requestAnimationFrame(() => document.getElementById("field-message")?.focus());
  };

  const copySummary = async () => {
    setCopied(await copyText(sentSummary.current));
  };

  // Готовые ссылки, чтобы отправить собранную заявку без бэкенда
  const summaryEncoded = encodeURIComponent(sentSummary.current);
  const whatsappOrderHref = `${CONTACTS.whatsappHref}?text=${summaryEncoded}`;
  const mailtoHref = `mailto:${CONTACTS.email}?subject=${encodeURIComponent(
    "Заявка с сайта А-Принт",
  )}&body=${summaryEncoded}`;

  return (
    <section id="contact" className="relative overflow-hidden bg-flame py-20 text-ink md:py-28 xl:py-32">
      <div aria-hidden="true" className="noise opacity-40" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-44 -left-32 size-[540px] rounded-full border border-ink/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 size-72 rounded-full border border-ink/15"
      />

      <div className="shell relative grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:gap-16">
        {/* ------------------------- контактная информация ------------------------- */}
        <Reveal>
          <div>
            <div className="flex items-center gap-3">
              <span className="eyebrow text-ink/60">08</span>
              <span className="h-px w-8 bg-ink/30" />
              <span className="eyebrow text-ink/60">Контакты</span>
            </div>

            <h2 className="display-section mt-6 text-[clamp(1.8rem,3.6vw,3.2rem)]">
              Давайте сделаем так, чтобы вас находили в одно касание
            </h2>

            <p className="mt-6 max-w-[470px] text-[15.5px] leading-[1.65] text-ink/75">
              Напишите, что нужно: метки, сайт, визитки или всё сразу. Ответим в рабочее время,
              пришлём смету и сроки.
            </p>

            <div className="mt-9 flex flex-col gap-4 border-t border-ink/25 pt-8">
              <a
                href={CONTACTS.phoneHref}
                className="group inline-flex w-fit items-center gap-3 font-display text-[23px] font-bold leading-none tracking-[-0.03em] transition-colors duration-200 hover:text-paper sm:text-[30px]"
              >
                <Phone className="size-5 shrink-0 text-ink/70 transition-colors duration-200 group-hover:text-paper" />
                {CONTACTS.phoneDisplay}
              </a>
              <a
                href={`mailto:${CONTACTS.email}`}
                className="group inline-flex w-fit items-center gap-3 text-[16px] font-bold transition-colors duration-200 hover:text-paper sm:text-[18px]"
              >
                <Mail className="size-5 shrink-0 text-ink/70 transition-colors duration-200 group-hover:text-paper" />
                {CONTACTS.email}
              </a>
              <a
                href={CONTACTS.telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-fit items-center gap-3 text-[16px] font-bold transition-colors duration-200 hover:text-paper sm:text-[18px]"
              >
                <Send className="size-5 shrink-0 text-ink/70 transition-colors duration-200 group-hover:text-paper" />
                Telegram {CONTACTS.telegram}
              </a>
              <a
                href={CONTACTS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-fit items-center gap-3 text-[16px] font-bold transition-colors duration-200 hover:text-paper sm:text-[18px]"
              >
                <WhatsApp className="size-5 shrink-0 text-ink/70 transition-colors duration-200 group-hover:text-paper" />
                WhatsApp: {CONTACTS.phoneDisplay}
              </a>
            </div>

            <div className="mt-9 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="eyebrow text-[10px] text-ink/55">Мастерская</p>
                <p className="mt-2.5 flex gap-2.5 text-[14px] font-semibold leading-snug">
                  <Pin className="mt-0.5 size-4 shrink-0" />
                  <span>
                    {CONTACTS.city}
                    <br />
                    <span className="font-medium text-ink/60">{CONTACTS.addressNote}</span>
                  </span>
                </p>
                <a
                  href={CONTACTS.addressMapHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-bold underline decoration-ink/30 underline-offset-2 transition-colors duration-200 hover:decoration-flame"
                >
                  Карточка на Яндекс Картах
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
              <div>
                <p className="eyebrow text-[10px] text-ink/55">Часы работы</p>
                <p className="mt-2.5 flex gap-2.5 text-[14px] font-semibold leading-snug">
                  <Clock className="mt-0.5 size-4 shrink-0" />
                  <span>{CONTACTS.hours}</span>
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* ------------------------------- форма ------------------------------- */}
        <Reveal delay={110}>
          <div className="rounded-frame bg-paper p-6 text-ink shadow-[0_40px_90px_-40px_rgba(20,19,15,0.6)] sm:p-8 lg:p-9">
            {sent ? (
              <div ref={resultRef} tabIndex={-1} role="status" aria-live="polite" className="outline-none">
                <div className="flex size-14 items-center justify-center rounded-full bg-flame text-white">
                  <Check className="size-7" strokeWidth={2.2} />
                </div>
                <h3 className="mt-5 font-display text-[24px] font-bold leading-[1.1] tracking-[-0.03em] sm:text-[28px]">
                  Заявка собрана
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.65] text-mute">
                  Спасибо, {form.name.trim()}! Осталось отправить её нам — выберите удобный канал,
                  и мы получим заявку сразу. Или позвоните:{" "}
                  <a
                    href={CONTACTS.phoneHref}
                    className="font-bold text-ink underline decoration-ink/30 underline-offset-2 transition-colors duration-200 hover:decoration-flame"
                  >
                    {CONTACTS.phoneDisplay}
                  </a>
                  .
                </p>

                <div className="mt-5 rounded-2xl border border-ink/10 bg-[#f8f4ee] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="eyebrow text-[10px] text-mute">Текст вашей заявки</p>
                    <button
                      type="button"
                      onClick={copySummary}
                      className="flex cursor-pointer items-center gap-1.5 text-[12px] font-bold text-ink transition-colors duration-200 hover:text-flame"
                    >
                      {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                      {copied ? "Скопировано" : "Скопировать"}
                    </button>
                  </div>
                  <pre className="mt-3 max-h-[170px] overflow-y-auto whitespace-pre-wrap font-sans text-[12.5px] leading-relaxed text-ink/75">
                    {sentSummary.current}
                  </pre>
                  <p className="sr-only" role="status" aria-live="polite">
                    {copied ? "Текст заявки скопирован в буфер обмена" : ""}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  <a
                    href={whatsappOrderHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-arrow bg-[#25d366] text-[#04250f] hover:bg-[#47e282]"
                  >
                    <WhatsApp className="size-4" />
                    Отправить в WhatsApp
                  </a>
                  <a href={mailtoHref} className="btn btn-line btn-sm">
                    <Mail className="size-4" />
                    На почту
                  </a>
                  <a
                    href={CONTACTS.telegramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-line btn-sm"
                  >
                    <Send className="size-4" />
                    В Telegram
                  </a>
                </div>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-4 cursor-pointer text-[13px] font-bold text-mute underline decoration-mute/40 underline-offset-2 transition-colors duration-200 hover:text-ink"
                >
                  Заполнить заново
                </button>
              </div>
            ) : (
              <form noValidate onSubmit={handleSubmit}>
                <h3 className="font-display text-[22px] font-bold leading-tight tracking-[-0.03em] sm:text-[26px]">
                  Оставить заявку
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-mute">
                  Заполните три поля — остальное уточним при разговоре.
                </p>

                <div className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="field-name" className="mb-2 block text-[12.5px] font-bold">
                      Как вас зовут <span className="text-flame-2">*</span>
                    </label>
                    <input
                      id="field-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Иван"
                      value={form.name}
                      onChange={(event) => update("name", event.target.value)}
                      className="field"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "error-name" : undefined}
                    />
                    {errors.name ? (
                      <p id="error-name" className="mt-1.5 text-[12.5px] font-semibold text-[#a82c08]">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="field-phone" className="mb-2 block text-[12.5px] font-bold">
                        Телефон <span className="text-flame-2">*</span>
                      </label>
                      <input
                        id="field-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="+7 (___) ___-__-__"
                        value={form.phone}
                        onChange={(event) => update("phone", formatPhone(event.target.value))}
                        className="field"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "error-phone" : undefined}
                      />
                      {errors.phone ? (
                        <p
                          id="error-phone"
                          className="mt-1.5 text-[12.5px] font-semibold text-[#a82c08]"
                        >
                          {errors.phone}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label htmlFor="field-contact" className="mb-2 block text-[12.5px] font-bold">
                        Telegram или e-mail{" "}
                        <span className="font-medium text-mute">— необязательно</span>
                      </label>
                      <input
                        id="field-contact"
                        name="contact"
                        type="text"
                        autoComplete="email"
                        placeholder="@nickname или почта"
                        value={form.contact}
                        onChange={(event) => update("contact", event.target.value)}
                        className="field"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="field-message" className="mb-2 block text-[12.5px] font-bold">
                      Комментарий <span className="font-medium text-mute">— необязательно</span>
                    </label>
                    <textarea
                      id="field-message"
                      name="message"
                      rows={6}
                      placeholder="Что нужно сделать, в какие сроки, есть ли готовые материалы"
                      value={form.message}
                      onChange={(event) => update("message", event.target.value)}
                      className="field resize-y"
                    />
                    <p className="mt-1.5 text-[12px] text-mute">
                      Смета из калькулятора подставится сюда автоматически.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="field-consent"
                      className="flex cursor-pointer items-start gap-3 text-[12.5px] leading-snug text-mute"
                    >
                      <input
                        id="field-consent"
                        name="consent"
                        type="checkbox"
                        checked={form.consent}
                        onChange={(event) => update("consent", event.target.checked)}
                        className="mt-0.5 size-4 shrink-0 cursor-pointer accent-[#ff4a17]"
                        aria-invalid={Boolean(errors.consent)}
                        aria-describedby={errors.consent ? "error-consent" : undefined}
                      />
                      <span>
                        Согласен на обработку персональных данных — они нужны только для ответа на
                        заявку.
                      </span>
                    </label>
                    {errors.consent ? (
                      <p
                        id="error-consent"
                        className="mt-1.5 text-[12.5px] font-semibold text-[#a82c08]"
                      >
                        {errors.consent}
                      </p>
                    ) : null}
                  </div>
                </div>

                <button type="submit" className="btn btn-ink btn-arrow mt-6 w-full">
                  Отправить заявку
                  <ArrowUpRight className="size-[18px]" />
                </button>
                <p className="mt-3.5 text-center text-[12px] leading-relaxed text-mute">
                  Или позвоните:{" "}
                  <a
                    href={CONTACTS.phoneHref}
                    className={cn(
                      "font-bold text-ink underline decoration-ink/30 underline-offset-2",
                      "transition-colors duration-200 hover:decoration-flame",
                    )}
                  >
                    {CONTACTS.phoneDisplay}
                  </a>
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
