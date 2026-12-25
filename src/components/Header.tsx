import { useEffect, useRef, useState, type MouseEvent } from "react";

import { CONTACTS, NAV, NAV_IDS } from "@/data/content";
import { useEscape, useLockBody, useScrollSpy, useScrolled } from "@/lib/hooks";
import { cn } from "@/utils/cn";

import { Close, Menu, Phone, Send } from "./icons";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(14);
  const active = useScrollSpy(NAV_IDS);
  const burgerRef = useRef<HTMLButtonElement>(null);

  useLockBody(open);

  const closeMenu = (returnFocus = true) => {
    setOpen(false);
    document.body.classList.remove("is-locked");
    if (returnFocus) {
      window.requestAnimationFrame(() => burgerRef.current?.focus());
    }
  };

  useEscape(open, () => closeMenu());

  // пока меню открыто, фокус не должен уходить на страницу под ним
  const menuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const menu = menuRef.current;
      if (!menu) return;
      const focusable = Array.from(
        menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  /** Переход по разделу из мобильного меню: сначала закрываем его, потом скроллим. */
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
            ? "border-b border-ink/10 bg-paper/88 shadow-[0_18px_40px_-32px_rgba(20,19,15,0.5)] backdrop-blur-xl"
            : "border-b border-transparent",
        )}
      >
        <div
          className={cn(
            "shell flex items-center justify-between gap-6 transition-[height] duration-300",
            scrolled ? "h-[68px]" : "h-[76px] md:h-[88px]",
          )}
        >
          <a
            href="#top"
            aria-label="А-Принт — в начало страницы"
            className="shrink-0 text-ink transition-colors duration-300 hover:text-flame"
          >
            <Logo />
          </a>

          <nav aria-label="Основная навигация" className="hidden items-center gap-6 lg:flex xl:gap-8">
            {NAV.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative flex items-center gap-1.5 py-2 text-[13.5px] font-semibold transition-colors duration-200",
                    isActive ? "text-ink" : "text-mute hover:text-ink",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "size-1.5 rounded-full bg-flame transition-all duration-300",
                      isActive ? "scale-100 opacity-100" : "scale-0 opacity-0",
                    )}
                  />
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={CONTACTS.phoneHref}
              className="hidden items-center gap-2 text-[13.5px] font-bold text-ink transition-colors duration-200 hover:text-flame xl:flex"
            >
              <Phone className="size-4 text-flame" />
              {CONTACTS.phoneDisplay}
            </a>
            <a href="#calc" className="btn btn-primary btn-sm hidden sm:inline-flex">
              Рассчитать
            </a>
            <button
              ref={burgerRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Открыть меню"
              className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-ink/20 text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper lg:hidden"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          ref={menuRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Меню сайта"
          className="fixed inset-0 z-[80] flex flex-col overflow-y-auto bg-ink text-paper lg:hidden [animation:rise-in_0.35s_cubic-bezier(0.2,0.7,0.2,1)_both]"
        >
          <div aria-hidden="true" className="noise" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-24 size-72 rounded-full bg-flame/25 blur-[90px]"
          />

          <div className="shell relative flex h-[76px] shrink-0 items-center justify-between">
            <span className="text-paper">
              <Logo />
            </span>
            <button
              type="button"
              autoFocus
              onClick={() => closeMenu()}
              aria-label="Закрыть меню"
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/25 text-paper transition-colors duration-200 hover:bg-paper hover:text-ink"
            >
              <Close className="size-5" />
            </button>
          </div>

          <nav aria-label="Навигация в мобильном меню" className="shell relative flex flex-1 flex-col justify-center py-6">
            {NAV.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={goFromMenu(item.id)}
                className="group flex items-baseline justify-between gap-4 border-b border-white/10 py-4"
              >
                <span className="font-display text-[24px] font-bold leading-none tracking-[-0.03em] transition-colors duration-200 group-hover:text-flame sm:text-[30px]">
                  {item.label}
                </span>
                <span className="text-[11px] font-bold tracking-[0.16em] text-paper/35">
                  0{index + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="shell relative flex shrink-0 flex-col gap-4 pb-8 pt-4">
            <div className="flex flex-col gap-1">
              <a
                href={CONTACTS.phoneHref}
                className="font-display text-[22px] font-bold tracking-[-0.02em] transition-colors duration-200 hover:text-flame"
              >
                {CONTACTS.phoneDisplay}
              </a>
              <p className="text-[13px] text-paper/50">{CONTACTS.hours}</p>
            </div>
            <div className="flex gap-2.5">
              <a href="#calc" onClick={goFromMenu("calc")} className="btn btn-primary flex-1">
                Рассчитать проект
              </a>
              <a
                href={CONTACTS.telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Написать в Telegram"
                className="btn btn-line-light btn-icon shrink-0"
              >
                <Send className="size-5" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
