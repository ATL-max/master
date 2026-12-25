import { useEffect, useRef, useState, type FormEvent } from "react";

import { Reveal } from "@/components/Reveal";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Mail,
  Phone,
  Pin,
  Plus,
  Send,
  WhatsApp,
} from "@/components/icons";
import { CONTACTS, FAQ } from "@/data/content";
import { copyText } from "@/lib/clipboard";
import type { OrderDraft } from "@/lib/variant";
import { cn } from "@/utils/cn";

/* ------------------------------- вопросы --------------------------- */

export function V2Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-[104px]">
              <p className="mono flex items-center gap-3 text-white/45">
                <span aria-hidden="true" className="h-px w-8 bg-signal" />
                <span className="text-signal">/ вопросы</span>
              </p>
              <h2 className="mt-5 text-[clamp(1.9rem,4vw,3.2rem)] font-extrabold leading-[1.0] tracking-[-0.04em] text-white">
                Коротко
                <br />
                о главном
              </h2>
              <p className="mt-6 max-w-[380px] text-[15px] leading-[1.65] text-white/55">
                Не нашли ответ? Напишите в WhatsApp или Telegram — отвечаем в рабочее время и
                помогаем выбрать подходящий вариант.
              </p>
              <div className="mt-7 flex flex-col items-start gap-3.5">
                <a
                  href={CONTACTS.phoneHref}
                  className="inline-flex items-center gap-2.5 text-[16px] font-bold text-white transition-colors duration-200 hover:text-signal"
                >
                  <Phone className="size-4 text-signal" />
                  {CONTACTS.phoneDisplay}
                </a>
                <a
                  href={CONTACTS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[15px] font-semibold text-white/80 transition-colors duration-200 hover:text-signal"
                >
                  <WhatsApp className="size-4 text-signal" />
                  WhatsApp
                </a>
                <a
                  href={CONTACTS.telegramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[15px] font-semibold text-white/80 transition-colors duration-200 hover:text-signal"
                >
                  <Send className="size-4 text-signal" />
                  Telegram {CONTACTS.telegram}
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="border-b border-white/10">
              {FAQ.map((item, index) => {
                const isOpen = open === index;
                return (
                  <div key={item.q} className="border-t border-white/10">
                    <h3>
                      <button
                        type="button"
                        id={`v2-faq-btn-${index}`}
                        aria-expanded={isOpen}
                        aria-controls={`v2-faq-panel-${index}`}
                        onClick={() => setOpen(isOpen ? null : index)}
                        className="group flex w-full cursor-pointer items-start justify-between gap-5 py-5 text-left sm:gap-8 sm:py-6"
                      >
                        <span
                          className={cn(
                            "text-[17px] font-extrabold leading-[1.25] tracking-[-0.02em] transition-colors duration-200 sm:text-[20px]",
                            isOpen ? "text-white" : "text-white/80 group-hover:text-signal",
                          )}
                        >
                          {item.q}
                        </span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            "mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-300",
                            isOpen
                              ? "rotate-45 border-signal bg-signal text-night"
                              : "border-white/20 text-white/70 group-hover:border-signal group-hover:text-signal",
                          )}
                        >
                          <Plus className="size-4" strokeWidth={2} />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={`v2-faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`v2-faq-btn-${index}`}
                      aria-hidden={!isOpen}
                      className={cn(
                        "grid transition-all duration-500 ease-out",
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-[640px] pb-6 pr-4 text-[15px] leading-[1.7] text-white/55 sm:pr-12">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- контакты -------------------------- */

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

const CHANNELS = [
  {
    key: "phone",
    href: CONTACTS.phoneHref,
    label: CONTACTS.phoneDisplay,
    big: true,
    note: "звонок",
    external: false,
  },
  {
    key: "whatsapp",
    href: CONTACTS.whatsappHref,
    label: "WhatsApp",
    big: false,
    note: "написать",
    external: true,
  },
  {
    key: "telegram",
    href: CONTACTS.telegramHref,
    label: `Telegram ${CONTACTS.telegram}`,
    big: false,
    note: "написать",
    external: true,
  },
  {
    key: "email",
    href: `mailto:${CONTACTS.email}`,
    label: CONTACTS.email,
    big: false,
    note: "письмо",
    external: false,
  },
] as const;

const CHANNEL_ICONS = {
  phone: Phone,
  whatsapp: WhatsApp,
  telegram: Send,
  email: Mail,
} as const;

export function V2Contact({ order }: { order: OrderDraft | null }) {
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

  const setName = (value: string) => {
    setForm((prev) => ({ ...prev, name: value }));
    setErrors((prev) => ({ ...prev, name: undefined }));
  };
  const setPhone = (value: string) => {
    setForm((prev) => ({ ...prev, phone: formatPhone(value) }));
    setErrors((prev) => ({ ...prev, phone: undefined }));
  };
  const setContactField = (value: string) =>
    setForm((prev) => ({ ...prev, contact: value }));
  const setMessage = (value: string) => setForm((prev) => ({ ...prev, message: value }));
  const setConsent = (value: boolean) => {
    setForm((prev) => ({ ...prev, consent: value }));
    setErrors((prev) => ({ ...prev, consent: undefined }));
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
      document.getElementById(`v2-field-${first}`)?.focus();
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
    window.requestAnimationFrame(() => document.getElementById("v2-field-message")?.focus());
  };

  const copySummary = async () => setCopied(await copyText(sentSummary.current));

  const summaryEncoded = encodeURIComponent(sentSummary.current);
  const mailtoHref = `mailto:${CONTACTS.email}?subject=${encodeURIComponent(
    "Заявка с сайта А-Принт",
  )}&body=${summaryEncoded}`;
  const whatsappOrderHref = `${CONTACTS.whatsappHref}?text=${summaryEncoded}`;

  return (
    <section id="contact" className="relative py-20 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-10 size-[420px] rounded-full bg-signal/[0.07] blur-[120px]"
      />

      <div className="shell relative">
        <div className="rounded-[32px] border border-white/10 bg-panel p-6 sm:p-10 lg:p-14">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14">
            {/* --------------- контактная информация --------------- */}
            <div>
              <p className="mono flex items-center gap-3 text-white/45">
                <span aria-hidden="true" className="h-px w-8 bg-signal" />
                <span className="text-signal">/ контакты</span>
              </p>
              <h2 className="mt-5 text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold leading-[1.0] tracking-[-0.04em] text-white">
                Давайте сделаем так, чтобы вас находили в одно касание
              </h2>
              <p className="mt-6 max-w-[470px] text-[15.5px] leading-[1.65] text-white/55">
                Напишите, что нужно: метки, сайт, визитки или всё сразу. Ответим в рабочее время,
                пришлём смету и сроки.
              </p>

              <div className="mt-8 flex flex-col gap-2.5">
                {CHANNELS.map((channel) => {
                  const Icon = CHANNEL_ICONS[channel.key];
                  return (
                    <a
                      key={channel.key}
                      href={channel.href}
                      {...(channel.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3.5 text-white transition-colors duration-200 hover:border-signal/50 hover:bg-signal/[0.05]"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <Icon
                          className={cn(
                            "size-[18px] shrink-0",
                            channel.key === "whatsapp" ? "text-[#3ee27c]" : "text-signal",
                          )}
                        />
                        <span
                          className={cn(
                            "truncate",
                            channel.big
                              ? "text-[17px] font-extrabold tracking-[-0.02em] sm:text-[19px]"
                              : "text-[15px] font-bold",
                          )}
                        >
                          {channel.label}
                        </span>
                      </span>
                      <span className="mono hidden shrink-0 text-white/30 sm:inline">
                        {channel.note}
                      </span>
                    </a>
                  );
                })}
              </div>

              <div className="mt-8 grid gap-5 border-t border-white/10 pt-6 sm:grid-cols-2">
                <div>
                  <p className="mono text-white/35">город</p>
                  <p className="mt-2.5 flex gap-2.5 text-[14px] font-semibold leading-snug text-white">
                    <Pin className="mt-0.5 size-4 shrink-0 text-signal" />
                    <span>
                      {CONTACTS.city}
                      <br />
                      <span className="font-normal text-white/45">{CONTACTS.addressNote}</span>
                    </span>
                  </p>
                  <a
                    href={CONTACTS.addressMapHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-bold text-signal transition-colors duration-200 hover:text-white"
                  >
                    Карточка на Яндекс Картах
                    <ArrowUpRight className="v2-arrow size-3.5" />
                  </a>
                </div>
                <div>
                  <p className="mono text-white/35">часы работы</p>
                  <p className="mt-2.5 flex gap-2.5 text-[14px] font-semibold leading-snug text-white">
                    <Clock className="mt-0.5 size-4 shrink-0 text-signal" />
                    <span>{CONTACTS.hours}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* --------------------------- форма --------------------------- */}
            <div className="rounded-3xl border border-white/10 bg-[#05070a] p-5 sm:p-8">
              {sent ? (
                <div
                  ref={resultRef}
                  tabIndex={-1}
                  role="status"
                  aria-live="polite"
                  className="outline-none"
                >
                  <div className="flex size-14 items-center justify-center rounded-full bg-signal text-night">
                    <Check className="size-7" strokeWidth={2.2} />
                  </div>
                  <h3 className="mt-5 text-[24px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[28px]">
                    Заявка собрана
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.65] text-white/55">
                    Спасибо, {form.name.trim()}! Осталось отправить её нам — выберите удобный канал,
                    и мы получим заявку сразу. Или позвоните:{" "}
                    <a
                      href={CONTACTS.phoneHref}
                      className="font-bold text-white underline decoration-white/30 underline-offset-2 transition-colors hover:decoration-signal"
                    >
                      {CONTACTS.phoneDisplay}
                    </a>
                    .
                  </p>

                  <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="mono text-white/40">текст заявки</p>
                      <button
                        type="button"
                        onClick={() => {
                          void copySummary();
                        }}
                        className="flex cursor-pointer items-center gap-1.5 text-[12px] font-bold text-white transition-colors duration-200 hover:text-signal"
                      >
                        {copied ? (
                          <Check className="size-3.5 text-signal" />
                        ) : (
                          <Copy className="size-3.5" />
                        )}
                        {copied ? "Скопировано" : "Скопировать"}
                      </button>
                    </div>
                    <pre className="mt-3 max-h-[170px] overflow-y-auto whitespace-pre-wrap font-sans text-[12.5px] leading-relaxed text-white/65">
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
                      className="v2-btn v2-btn--wa v2-btn--sm"
                    >
                      <WhatsApp className="size-4" />
                      Отправить в WhatsApp
                    </a>
                    <a href={mailtoHref} className="v2-btn v2-btn--line v2-btn--sm">
                      <Mail className="size-4" />
                      На почту
                    </a>
                    <a
                      href={CONTACTS.telegramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="v2-btn v2-btn--line v2-btn--sm"
                    >
                      <Send className="size-4" />
                      В Telegram
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="v2-btn v2-btn--line v2-btn--sm"
                    >
                      Заполнить заново
                    </button>
                  </div>
                </div>
              ) : (
                <form noValidate onSubmit={handleSubmit}>
                  <h3 className="text-[22px] font-extrabold leading-tight tracking-[-0.03em] text-white sm:text-[26px]">
                    Оставить заявку
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-white/45">
                    Заполните три поля — остальное уточним при разговоре.
                  </p>

                  <div className="mt-6 space-y-4">
                    <div>
                      <label
                        htmlFor="v2-field-name"
                        className="mb-2 block text-[12.5px] font-semibold text-white/70"
                      >
                        Как вас зовут <span className="text-signal">*</span>
                      </label>
                      <input
                        id="v2-field-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Иван"
                        value={form.name}
                        onChange={(event) => setName(event.target.value)}
                        className="v2-field"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "v2-error-name" : undefined}
                      />
                      {errors.name ? (
                        <p
                          id="v2-error-name"
                          className="mt-1.5 text-[12.5px] font-semibold text-[#ff9db8]"
                        >
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="v2-field-phone"
                          className="mb-2 block text-[12.5px] font-semibold text-white/70"
                        >
                          Телефон <span className="text-signal">*</span>
                        </label>
                        <input
                          id="v2-field-phone"
                          name="phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          placeholder="+7 (___) ___-__-__"
                          value={form.phone}
                          onChange={(event) => setPhone(event.target.value)}
                          className="v2-field"
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? "v2-error-phone" : undefined}
                        />
                        {errors.phone ? (
                          <p
                            id="v2-error-phone"
                            className="mt-1.5 text-[12.5px] font-semibold text-[#ff9db8]"
                          >
                            {errors.phone}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label
                          htmlFor="v2-field-contact"
                          className="mb-2 block text-[12.5px] font-semibold text-white/70"
                        >
                          Telegram или e-mail{" "}
                          <span className="font-normal text-white/35">— необязательно</span>
                        </label>
                        <input
                          id="v2-field-contact"
                          name="contact"
                          type="text"
                          autoComplete="email"
                          placeholder="@nickname или почта"
                          value={form.contact}
                          onChange={(event) => setContactField(event.target.value)}
                          className="v2-field"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="v2-field-message"
                        className="mb-2 block text-[12.5px] font-semibold text-white/70"
                      >
                        Комментарий{" "}
                        <span className="font-normal text-white/35">— необязательно</span>
                      </label>
                      <textarea
                        id="v2-field-message"
                        name="message"
                        rows={6}
                        placeholder="Что нужно сделать, в какие сроки, есть ли готовые материалы"
                        value={form.message}
                        onChange={(event) => setMessage(event.target.value)}
                        className="v2-field resize-y"
                      />
                      <p className="mt-1.5 text-[12px] text-white/35">
                        Смета из калькулятора подставится сюда автоматически.
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="v2-field-consent"
                        className="flex cursor-pointer items-start gap-3 text-[12.5px] leading-snug text-white/45"
                      >
                        <input
                          id="v2-field-consent"
                          name="consent"
                          type="checkbox"
                          checked={form.consent}
                          onChange={(event) => setConsent(event.target.checked)}
                          className="mt-0.5 size-4 shrink-0 cursor-pointer accent-[#35e7ff]"
                          aria-invalid={Boolean(errors.consent)}
                          aria-describedby={errors.consent ? "v2-error-consent" : undefined}
                        />
                        <span>
                          Согласен на обработку персональных данных — они нужны только для ответа
                          на заявку.
                        </span>
                      </label>
                      {errors.consent ? (
                        <p
                          id="v2-error-consent"
                          className="mt-1.5 text-[12.5px] font-semibold text-[#ff9db8]"
                        >
                          {errors.consent}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <button type="submit" className="v2-btn v2-btn--signal mt-6 w-full">
                    Собрать заявку
                    <ArrowUpRight className="v2-arrow size-[18px]" />
                  </button>
                  <p className="mt-3.5 text-center text-[12px] leading-relaxed text-white/40">
                    Или напишите сразу:{" "}
                    <a
                      href={CONTACTS.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-white underline decoration-white/30 underline-offset-2 transition-colors hover:decoration-signal"
                    >
                      WhatsApp
                    </a>{" "}
                    ·{" "}
                    <a
                      href={CONTACTS.telegramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-white underline decoration-white/30 underline-offset-2 transition-colors hover:decoration-signal"
                    >
                      Telegram
                    </a>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
