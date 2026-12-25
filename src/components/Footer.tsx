import { CONTACTS, NAV, REVIEWS } from "@/data/content";

import { Mail, Phone, Send } from "./icons";
import { Logo } from "./Logo";

const FOOTER_SERVICES = [
  { label: "NFC-метки и стенды", href: "#services" },
  { label: "Сайты-визитки и лендинги", href: "#services" },
  { label: "Визитки с NFC", href: "#services" },
  { label: "Плёнка, плакаты, баннеры", href: "#print" },
  { label: "Таблички и УФ-печать на ПВХ", href: "#print" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink pb-[92px] pt-16 text-paper md:pb-0">
      <div aria-hidden="true" className="noise" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-56 left-1/2 size-[620px] -translate-x-1/2 rounded-full bg-flame/10 blur-[120px]"
      />

      <div className="shell relative">
        <div className="grid gap-10 pb-14 md:grid-cols-2 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)_minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-12">
          <div>
            <a
              href="#top"
              aria-label="А-Принт — в начало страницы"
              className="inline-block text-paper transition-colors duration-200 hover:text-flame"
            >
              <Logo />
            </a>
            <p className="mt-6 max-w-[330px] text-[14px] leading-[1.7] text-paper/55">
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
            </div>
          </div>

          <div>
            <p className="eyebrow text-[10px] text-paper/40">Разделы</p>
            <ul className="mt-5 space-y-3">
              {NAV.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-[14px] text-paper/70 transition-colors duration-200 hover:text-flame"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-[10px] text-paper/40">Услуги</p>
            <ul className="mt-5 space-y-3">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-[14px] text-paper/70 transition-colors duration-200 hover:text-flame"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-[10px] text-paper/40">Контакты</p>
            <div className="mt-5 space-y-4 text-[14px] leading-snug">
              <a
                href={CONTACTS.phoneHref}
                className="block font-display text-[18px] font-bold tracking-[-0.02em] transition-colors duration-200 hover:text-flame"
              >
                {CONTACTS.phoneDisplay}
              </a>
              <a
                href={`mailto:${CONTACTS.email}`}
                className="block text-paper/70 transition-colors duration-200 hover:text-flame"
              >
                {CONTACTS.email}
              </a>
              <p className="text-paper/70">
                {CONTACTS.telegram}
                <br />
                <span className="text-paper/40">Telegram</span>
              </p>
              <p className="text-paper/70">{CONTACTS.city}</p>
              <p className="text-paper/40">{CONTACTS.hours}</p>
              <div className="border-t border-white/10 pt-4">
                <p className="eyebrow text-[10px] text-paper/40">Отзывы</p>
                <ul className="mt-3 space-y-2">
                  <li>
                    <a
                      href={REVIEWS.yandex.writeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] font-semibold text-paper/70 transition-colors duration-200 hover:text-flame"
                    >
                      {REVIEWS.yandex.writeLabel}
                    </a>
                  </li>
                  <li>
                    <a
                      href={REVIEWS.gis.writeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] font-semibold text-paper/70 transition-colors duration-200 hover:text-flame"
                    >
                      {REVIEWS.gis.writeLabel}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 py-7 text-[12px] text-paper/35 md:flex-row md:items-center md:justify-between md:gap-6">
          <p>
            © {year} Мастерская рекламы «А-Принт», {CONTACTS.city}
          </p>
          <p>Цены на сайте не являются публичной офертой.</p>
        </div>
      </div>
    </footer>
  );
}
