import { useEffect, useRef, useState } from "react";

import { CONTACTS, NAV, NAV_IDS } from "@/data/content";
import { useLockBody, useScrolled, useScrollSpy } from "@/lib/hooks";

import { CalculatorIcon, Close, MaxIcon, Menu, Phone, Send, VkIcon, WhatsApp } from "./icons";
import { Logo } from "./Logo";

function QuickContacts() {
  return (
    <div className="quick-contacts">
      <a className="call-number" href={CONTACTS.phoneHref}>
        <Phone />
        {CONTACTS.phoneDisplay}
      </a>
      <div className="contact-inks">
        <a
          href={CONTACTS.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Написать в WhatsApp"
          title="WhatsApp"
        >
          <WhatsApp />
        </a>
        <a
          href={CONTACTS.telegramHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Написать в Telegram"
          title="Telegram"
          className="ink-tg"
        >
          <Send />
        </a>
        <a
          href={CONTACTS.maxHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Написать в MAX"
          title="MAX"
          className="ink-max"
        >
          <MaxIcon />
        </a>
        <a
          href={CONTACTS.vkHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Группа ВКонтакте"
          title="Группа ВКонтакте"
          className="ink-vk"
        >
          <VkIcon />
        </a>
      </div>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(NAV_IDS, 125);
  const scrolled = useScrolled(20);
  const menuRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useLockBody(open);

  useEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    menu?.showModal();
    closeRef.current?.focus({ preventScroll: true });
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => {
      if (desktop.matches) menu?.close();
    };
    desktop.addEventListener("change", onResize);
    return () => desktop.removeEventListener("change", onResize);
  }, [open]);

  const links = (mobile: boolean) =>
    NAV.map(({ id, label }) => {
      if (!mobile && id === "faq") return null;
      return (
        <a
          key={id}
          href={`#${id}`}
          aria-current={active === id ? "location" : undefined}
          onClick={mobile ? () => menuRef.current?.close() : undefined}
        >
          {label}
        </a>
      );
    });

  return (
    <>
      <header className={`site-header stock${scrolled ? " is-scrolled" : ""}`}>
        <div className="masthead shell">
          <a href="#top" className="brand-link" aria-label="А-Принт: в начало страницы">
            <Logo />
          </a>
          <nav aria-label="Основная навигация" className="desktop-nav">
            {links(false)}
          </nav>
          <QuickContacts />
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-controls="mobile-menu"
            aria-expanded={open}
            aria-label="Открыть меню"
            className="nav-handle"
          >
            <Menu />
          </button>
        </div>
      </header>
      <dialog
        ref={menuRef}
        id="mobile-menu"
        aria-label="Меню сайта"
        className="mobile-menu stock"
        onClose={() => setOpen(false)}
      >
        <div className="shell">
          <div className="masthead">
            <a
              href="#top"
              onClick={() => menuRef.current?.close()}
              aria-label="А-Принт: в начало страницы"
            >
              <Logo />
            </a>
            <button
              type="button"
              ref={closeRef}
              className="nav-handle"
              aria-label="Закрыть меню"
              onClick={() => menuRef.current?.close()}
            >
              <Close />
            </button>
          </div>
          <nav aria-label="Мобильная навигация">{links(true)}</nav>
          <QuickContacts />
          <a href="#calc" onClick={() => menuRef.current?.close()} className="btn btn-primary w-full">
            <CalculatorIcon /> Рассчитать стоимость
          </a>
        </div>
      </dialog>
    </>
  );
}

export function MobileBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    // Keep the quick links out of the way when the actual order controls are in view.
    const inView = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) inView.add(target);
          else inView.delete(target);
        }
        setShow(inView.size === 0);
      },
      { rootMargin: "-68px 0px 0px" },
    );
    document.querySelectorAll("#top, #calc, #contact, footer").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  if (!show) return null;
  return (
    <nav className="mobile-actions stock md:hidden" aria-label="Быстрые действия">
      <a href={CONTACTS.phoneHref} className="btn btn-line btn-sm flex-1">
        <Phone />
        Позвонить
      </a>
      <a href="#calc" className="btn btn-primary btn-sm flex-1">
        <CalculatorIcon />
        Рассчитать
      </a>
    </nav>
  );
}
