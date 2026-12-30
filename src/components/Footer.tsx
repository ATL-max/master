import { CONTACTS, NAV, REVIEWS } from "@/data/content";

import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="site-footer ink-board">
      <div className="shell">
        <div className="footer-main">
          <div>
            <a href="#top" className="brand-link" aria-label="А-Принт: в начало страницы">
              <Logo />
            </a>
            <p>
              Мастерская рекламы
              <br />в Новосибирске
            </p>
          </div>
          <nav className="footer-nav" aria-label="Разделы сайта">
            {NAV.map(({ id, label }) => (
              <a href={`#${id}`} key={id}>
                {label}
              </a>
            ))}
          </nav>
          <div className="footer-contact">
            <a href={CONTACTS.phoneHref}>{CONTACTS.phoneDisplay}</a>
            <a href={`mailto:${CONTACTS.email}`}>{CONTACTS.email}</a>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              <a href={CONTACTS.whatsappHref} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
              <a href={CONTACTS.telegramHref} target="_blank" rel="noopener noreferrer">
                Telegram
              </a>
              <a href={CONTACTS.maxHref} target="_blank" rel="noopener noreferrer">
                MAX
              </a>
              <a href={CONTACTS.vkHref} target="_blank" rel="noopener noreferrer">
                ВКонтакте
              </a>
            </div>
          </div>
          <div className="footer-reviews">
            <h3>Отзывы</h3>
            {Object.values(REVIEWS).map(({ name, writeLabel, writeUrl }) => (
              <a key={name} href={writeUrl} target="_blank" rel="noopener noreferrer">
                {writeLabel}
              </a>
            ))}
          </div>
        </div>
        <div className="colophon">
          <p>© {new Date().getFullYear()} Мастерская рекламы «А-Принт»</p>
          <p>Цены на сайте не являются публичной офертой.</p>
        </div>
      </div>
    </footer>
  );
}
