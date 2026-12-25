import { useEffect, useRef, useState } from "react";

import cafe from "@/assets/img/work-cafe.avif";
import { useInView } from "@/lib/hooks";

import { Lock, Waves } from "./icons";
import { Logo } from "./Logo";

const menu = [
  ["Фильтр", 180],
  ["Флэт уайт", 220],
  ["Круассан", 160],
];

export function NfcDemo() {
  const stage = useRef<HTMLDivElement>(null);
  const visible = useInView(stage, 0.4);
  const [tapped, setTapped] = useState(false);
  const [manual, setManual] = useState(false);

  // Demonstrate a single tap without overriding an early user interaction.
  useEffect(() => {
    if (!visible || manual || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setTapped(true), 1450);
    return () => window.clearTimeout(timer);
  }, [visible, manual]);

  return (
    <div
      ref={stage}
      className={`nfc-demo${tapped ? " is-tapped" : ""}`}
      role="group"
      aria-label="Пример работы NFC-карты"
    >
      <div className="sample-phone" aria-hidden="true">
        <div className="sample-screen">
          <div className="sample-lock">
            <strong>10:41</strong>
            <Waves />
            Поднесите карту
            <br />к телефону
          </div>
          <div className="sample-menu">
            <small>
              <Lock />
              teply-hleb.ru
            </small>
            <img src={cafe} alt="" />
            <div>
              <span>Меню кофейни</span>
              <strong>Тёплый хлеб</strong>
              {menu.map(([title, price]) => (
                <p key={title}>
                  {title}
                  <i />
                  {price} ₽
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
      <p className="demo-hint" aria-hidden="true">
        Нажмите
        <br />
        на карту
        <svg
          viewBox="0 0 65 80"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M17 3C-5 52 78 37 48 75m-8-17 8 17 15-9" />
        </svg>
      </p>
      <button
        className="sample-card stock"
        type="button"
        aria-pressed={tapped}
        aria-label={tapped ? "Убрать NFC-карточку от телефона" : "Приложить NFC-карточку к телефону"}
        onClick={() => {
          setManual(true);
          setTapped((state) => !state);
        }}
      >
        <Logo />
        <span className="card-stripes" aria-hidden="true" />
        <span className="card-chip">
          NFC <Waves />
        </span>
      </button>
      <span role="status" className="sr-only">
        {tapped ? "Открылось меню кофейни «Тёплый хлеб»." : "Телефон ждёт касания карты."}
      </span>
    </div>
  );
}
