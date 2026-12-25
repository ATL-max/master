import { useRef, useState, type CSSProperties, type MouseEvent } from "react";

import "@/v2/v2.css";

import { Reveal } from "@/components/Reveal";
import { VariantSwitch } from "@/components/VariantSwitch";
import {
  ArrowUpRight,
  Close,
  Mail,
  Menu,
  Phone,
  Send,
  Star,
  WhatsApp,
} from "@/components/icons";
import { CONTACTS, HERO_PRICES, NAV_V2, NAV_V2_IDS, REVIEWS, STATS } from "@/data/content";
import { useEscape, useFocusTrap, useLockBody, useScrollSpy, useScrolled } from "@/lib/hooks";
import type { VariantKey, VariantProps } from "@/lib/variant";
import { cn } from "@/utils/cn";
import { HeroPhone } from "@/v2/HeroPhone";
import { V2Calculator } from "@/v2/V2Calculator";
import { V2Contact, V2Faq } from "@/v2/V2FaqContact";
import { V2Reviews } from "@/v2/V2Reviews";
import { V2About, V2Nfc, V2Services } from "@/v2/V2Sections";
import { V2Works } from "@/v2/V2Works";
import { V2Logo } from "@/v2/V2ui";

/**
 * Вариант 2 — тёмная «техно»-тема: Onest + JetBrains Mono, сигнальный циан,
 * акцент на технологичность NFC и отзывы на картах.
 */
export default function VariantTwo({
  variant,
  onVariant,
  calcState,
  onCalcChange,
  order,
  onOrder,
  onPickService,
  onApplyCase,
}: VariantProps) {
  return (
    <div className="v2-root">
      <V2Header variant={variant} onVariant={onVariant} />

      <main>
        <V2Hero />
        <V2Ticker />
        <V2Services onPick={onPickService} />
        <V2Nfc />
        <V2Works onApplyCase={onApplyCase} />
        <V2Reviews />
        <V2About />
        <V2Calculator state={calcState} onChange={onCalcChange} onOrder={onOrder} />
        <V2Faq />
        <V2Contact order={order} />
      </main>

      <V2Footer variant={variant} onVariant={onVariant} />
      <V2MobileBar />
    </div>
  );
}

/* --------------------------------- шапка --------------------------------- */

type SwitchProps = {
  variant: VariantKey;
  onVariant: (variant: VariantKey) => void;
};

function V2Header({ variant, onVariant }: SwitchProps) {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(14);
  const active = useScrollSpy(NAV_V2_IDS);
  const menuRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  const closeMenu = (returnFocus = true) => {
    setOpen(false);
    if (returnFocus) {
      window.requestAnimationFrame(() => burgerRef.current?.focus());
    }
  };

  useLockBody(open);
  useFocusTrap(menuRef, open);
  useEscape(open, () => closeMenu());

  const goFromMenu = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    closeMenu(false);
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300",
          scrolled
            ? "border-b border-white/10 bg-night/85 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl"
            : "border-b border-transparent",
        )}
      >
        <div
          className={cn(
            "shell flex items-center justify-between gap-4 transition-[height] duration-300",
            scrolled ? "h-[66px]" : "h-[78px]",
          )}
        >
          <a href="#top" aria-label="А-Принт — в начало страницы" className="shrink-0">
            <V2Logo />
          </a>

          <nav aria-label="Основная навигация" className="hidden items-center gap-6 xl:flex">
            {NAV_V2.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
                className={cn(
                  "relative py-2 text-[13.5px] font-medium transition-colors duration-200",
                  active === item.id ? "text-signal" : "text-white/65 hover:text-white",
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <VariantSwitch value={variant} onChange={onVariant} tone="on-dark" />
            <a href="#contact" className="v2-btn v2-btn--signal v2-btn--sm hidden md:inline-flex">
              Обсудить проект
            </a>
            <button
              ref={burgerRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="v2-menu"
              aria-label="Открыть меню"
              className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-white/20 text-white transition-colors duration-200 hover:border-signal hover:text-signal xl:hidden"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          ref={menuRef}
          id="v2-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Меню сайта"
          className="fixed inset-0 z-[80] flex flex-col overflow-y-auto bg-night text-white xl:hidden [animation:rise-in_0.35s_cubic-bezier(0.2,0.7,0.2,1)_both]"
        >
          <div
            aria-hidden="true"
            className="v2-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
          />

          <div className="shell relative flex h-[78px] shrink-0 items-center justify-between">
            <V2Logo />
            <button
              type="button"
              autoFocus
              onClick={() => closeMenu()}
              aria-label="Закрыть меню"
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/20 text-white transition-colors duration-200 hover:bg-white hover:text-night"
            >
              <Close className="size-5" />
            </button>
          </div>

          <nav
            aria-label="Навигация в мобильном меню"
            className="shell relative flex flex-1 flex-col justify-center py-6"
          >
            {NAV_V2.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={goFromMenu(item.id)}
                className="group flex items-baseline justify-between gap-4 border-b border-white/10 py-4"
              >
                <span className="flex items-baseline gap-3">
                  <span className="mono text-signal">0{index + 1}</span>
                  <span className="text-[26px] font-extrabold leading-none tracking-[-0.035em] transition-colors duration-200 group-hover:text-signal sm:text-[32px]">
                    {item.label}
                  </span>
                </span>
                <ArrowUpRight className="size-5 shrink-0 text-white/25 transition-colors duration-200 group-hover:text-signal" />
              </a>
            ))}
          </nav>

          <div className="shell relative flex shrink-0 flex-col gap-4 pb-8 pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={CONTACTS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Написать в WhatsApp"
                className="v2-btn v2-btn--wa v2-btn--sm"
              >
                <WhatsApp className="size-4" />
                WhatsApp
              </a>
              <a
                href={CONTACTS.telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Написать в Telegram"
                className="v2-btn v2-btn--line v2-btn--sm"
              >
                <Send className="size-4" />
                Telegram
              </a>
              <a
                href={`mailto:${CONTACTS.email}`}
                aria-label="Написать на почту"
                className="v2-btn v2-btn--line v2-btn--sm px-4"
              >
                <Mail className="size-4" />
              </a>
            </div>

            <div className="flex items-center justify-between gap-3">
              <a
                href="#calc"
                onClick={goFromMenu("calc")}
                className="v2-btn v2-btn--signal flex-1"
              >
                Рассчитать проект
                <ArrowUpRight className="v2-arrow size-4" />
              </a>
              <VariantSwitch value={variant} onChange={onVariant} tone="on-dark" />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

/* ---------------------------------- hero --------------------------------- */

function V2Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-16 pt-[104px] sm:pt-[116px] md:pb-20 md:pt-[150px]"
    >
      <div
        aria-hidden="true"
        className="v2-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-32 size-[620px] rounded-full bg-signal/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-[46%] size-[420px] rounded-full bg-berry/10 blur-[120px]"
      />

      <div className="shell relative">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-white/10 pb-4">
          <p className="mono text-white/45">Новосибирск · работаем по всей России</p>
          <p className="mono hidden text-white/45 lg:block">
            NFC-метки · сайты · визитки · с 2014 года
          </p>
          <p className="mono flex items-center gap-2 text-white/70">
            <span aria-hidden="true" className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-signal opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-signal" />
            </span>
            Принимаем заказы
          </p>
        </div>

        <div className="grid items-center gap-12 pb-4 pt-10 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:gap-10 lg:pt-14 xl:gap-14">
          <div>
            <p
              className="hero-rise mono text-white/45"
              style={{ "--rise-delay": "40ms" } as CSSProperties}
            >
              Мастерская рекламы «А-Принт»
            </p>

            <h1
              className="hero-rise mt-5 text-[clamp(2.4rem,5vw,4.8rem)] font-extrabold leading-[0.95] tracking-[-0.045em] text-white"
              style={{ "--rise-delay": "110ms" } as CSSProperties}
            >
              Касание,
              <br />
              которое
              <br />
              <span className="text-signal">продаёт.</span>
            </h1>

            <p
              className="hero-rise mt-7 max-w-[520px] text-[16px] leading-[1.68] text-white/60"
              style={{ "--rise-delay": "190ms" } as CSSProperties}
            >
              NFC-метки, сайты и печатная продукция для бизнеса. Человек подносит телефон к метке —
              и через секунду смотрит ваше меню, каталог или форму записи. Без приложений и поиска.
            </p>

            <div
              className="hero-rise mt-8 flex flex-wrap gap-3"
              style={{ "--rise-delay": "260ms" } as CSSProperties}
            >
              <a href="#calc" className="v2-btn v2-btn--signal">
                Рассчитать проект
                <ArrowUpRight className="v2-arrow size-[18px]" />
              </a>
              <a href="#works" className="v2-btn v2-btn--line">
                Смотреть работы
              </a>
            </div>

            <div
              className="hero-rise mt-9 flex flex-wrap items-center gap-x-3 gap-y-2.5 border-t border-white/10 pt-6"
              style={{ "--rise-delay": "320ms" } as CSSProperties}
            >
              <span className="mono text-white/40">Отзывы клиентов</span>
              <a
                href={REVIEWS.yandex.reviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v2-linkchip"
              >
                <Star className="size-3.5 text-sun" />
                Яндекс Карты
                <ArrowUpRight className="v2-arrow size-3.5" />
              </a>
              <a
                href={REVIEWS.gis.reviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v2-linkchip"
              >
                <Star className="size-3.5 text-gis" />
                2ГИС
                <ArrowUpRight className="v2-arrow size-3.5" />
              </a>
            </div>

            <dl
              className="hero-rise mt-9 grid max-w-[460px] grid-cols-3 gap-4"
              style={{ "--rise-delay": "370ms" } as CSSProperties}
            >
              {HERO_PRICES.map((price) => (
                <div key={price.label}>
                  <dt className="mono text-white/35">{price.label}</dt>
                  <dd className="mt-1.5 text-[15px] font-bold leading-none text-white">
                    {price.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div
            className="hero-rise w-full"
            style={{ "--rise-delay": "280ms" } as CSSProperties}
          >
            <HeroPhone />
          </div>
        </div>

        <Reveal>
          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-white/10 pt-8 md:mt-16 md:grid-cols-4 lg:gap-x-10">
            {STATS.map((stat) => (
              <div key={stat.value}>
                <dt className="text-[24px] font-extrabold leading-none tracking-[-0.035em] text-white sm:text-[28px] xl:text-[34px]">
                  {stat.value}
                </dt>
                <dd className="mt-3 max-w-[230px] text-[13px] leading-snug text-white/45">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------ бегущая строка --------------------------- */

const TICKER_ITEMS = [
  "NFC-метки",
  "Сайты",
  "Визитки",
  "Полиграфия",
  "Вывески",
  "Логотипы",
  "Отзывы на картах",
  "Доставка по России",
];

function V2Ticker() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-white/10 bg-[#0a0e13] py-3.5"
    >
      <div className="marquee">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {[0, 1].map((pass) => (
              <div key={pass} className="flex shrink-0 items-center">
                {TICKER_ITEMS.map((item) => (
                  <span key={item} className="flex shrink-0 items-center gap-5 px-5">
                    <span className="mono whitespace-nowrap text-[11px] tracking-[0.16em] text-white/55">
                      {item}
                    </span>
                    <span className="size-1.5 rotate-45 bg-signal" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* --------------------------------- подвал -------------------------------- */

const V2_FOOTER_SERVICES = [
  "NFC-метки и стенды",
  "Сайты-визитки и лендинги",
  "Визитки с NFC",
  "Полиграфия и наружка",
  "Вывески и таблички",
];

function V2Footer({ variant, onVariant }: SwitchProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#05070a] pb-[96px] pt-14 text-white md:pb-0">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 left-1/2 size-[620px] -translate-x-1/2 rounded-full bg-signal/10 blur-[130px]"
      />

      <div className="shell relative">
        <div className="grid gap-10 pb-12 md:grid-cols-2 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.6fr)_minmax(0,0.8fr)_minmax(0,1.05fr)] lg:gap-10">
          <div>
            <a
              href="#top"
              aria-label="А-Принт — в начало страницы"
              className="inline-block"
            >
              <V2Logo />
            </a>
            <p className="mt-5 max-w-[320px] text-[14px] leading-[1.7] text-white/50">
              Мастерская рекламы: NFC-метки, сайты и визитки для малого бизнеса. Дизайн, печать и
              технологии под одной крышей.
            </p>
            <div className="mt-6 flex gap-2.5">
              <a
                href={CONTACTS.phoneHref}
                aria-label="Позвонить в мастерскую"
                className="grid size-11 place-items-center rounded-full border border-white/20 transition-colors duration-200 hover:bg-paper hover:text-ink"
              >
                <Phone className="size-[18px]" />
              </a>
              <a
                href={`mailto:${CONTACTS.email}`}
                aria-label="Написать на почту"
                className="grid size-11 place-items-center rounded-full border border-white/20 transition-colors duration-200 hover:bg-paper hover:text-ink"
              >
                <Mail className="size-[18px]" />
              </a>
              <a
                href={CONTACTS.telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Написать в Telegram"
                className="grid size-11 place-items-center rounded-full border border-white/20 transition-colors duration-200 hover:bg-paper hover:text-ink"
              >
                <Send className="size-[18px]" />
              </a>
              <a
                href={CONTACTS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Написать в WhatsApp"
                className="grid size-11 place-items-center rounded-full border border-white/20 transition-colors duration-200 hover:bg-paper hover:text-ink"
              >
                <WhatsApp className="size-[18px]" />
              </a>
            </div>
          </div>

          <div>
            <p className="mono text-white/35">разделы</p>
            <ul className="mt-5 space-y-3">
              {NAV_V2.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-[14px] text-white/65 transition-colors duration-200 hover:text-signal"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  className="text-[14px] text-white/65 transition-colors duration-200 hover:text-signal"
                >
                  Контакты
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="mono text-white/35">услуги</p>
            <ul className="mt-5 space-y-3">
              {V2_FOOTER_SERVICES.map((label) => (
                <li key={label}>
                  <a
                    href="#services"
                    className="text-[14px] text-white/65 transition-colors duration-200 hover:text-signal"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mono text-white/35">контакты</p>
            <div className="mt-5 space-y-4 text-[14px] leading-snug">
              <a
                href={CONTACTS.phoneHref}
                className="block text-[18px] font-extrabold tracking-[-0.02em] text-white transition-colors duration-200 hover:text-signal"
              >
                {CONTACTS.phoneDisplay}
              </a>
              <a
                href={`mailto:${CONTACTS.email}`}
                className="block break-all text-white/65 transition-colors duration-200 hover:text-signal"
              >
                {CONTACTS.email}
              </a>
              <p className="text-white/65">
                Telegram {CONTACTS.telegram}
                <br />
                <span className="text-white/35">WhatsApp: {CONTACTS.phoneDisplay}</span>
              </p>
              <p className="text-white/65">
                {CONTACTS.city}
                <br />
                <span className="text-white/35">{CONTACTS.hours}</span>
              </p>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              <p className="mono text-white/35">отзывы</p>
              <ul className="mt-3 space-y-2.5">
                <li>
                  <a
                    href={REVIEWS.yandex.writeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13px] font-semibold leading-snug text-white/70 transition-colors duration-200 hover:text-signal"
                  >
                    {REVIEWS.yandex.writeLabel}
                  </a>
                </li>
                <li>
                  <a
                    href={REVIEWS.gis.writeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13px] font-semibold leading-snug text-white/70 transition-colors duration-200 hover:text-signal"
                  >
                    {REVIEWS.gis.writeLabel}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-7 text-[12px] text-white/35 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} Мастерская рекламы «А-Принт», {CONTACTS.city}
          </p>
          <p className="order-3 md:order-none">Цены на сайте не являются публичной офертой.</p>
          <VariantSwitch value={variant} onChange={onVariant} tone="on-dark" />
        </div>
      </div>
    </footer>
  );
}

/* --------------------------- мобильная панель ---------------------------- */

function V2MobileBar() {
  const show = useScrolled(680);
  if (!show) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-night/95 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl md:hidden [animation:rise-in_0.35s_cubic-bezier(0.2,0.7,0.2,1)_both]">
      <div className="mx-auto flex max-w-[520px] items-center gap-2.5">
        <a
          href={CONTACTS.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="v2-btn v2-btn--line v2-btn--sm flex-1"
        >
          <WhatsApp className="size-4" />
          WhatsApp
        </a>
        <a href="#calc" className="v2-btn v2-btn--signal v2-btn--sm flex-1">
          Рассчитать
          <ArrowUpRight className="v2-arrow size-4" />
        </a>
      </div>
    </div>
  );
}
