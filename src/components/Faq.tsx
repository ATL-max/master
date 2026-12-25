import { useState } from "react";

import { CONTACTS, FAQ } from "@/data/content";

import { Phone, Plus, Send } from "./icons";
import { Reveal } from "./Reveal";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section faq">
      <div className="shell faq-layout">
        <Reveal>
          <div className="faq-intro">
            <h2 className="display-section impressed">Частые вопросы</h2>
            <p>Не нашли ответ? Позвоните нам или напишите в Telegram.</p>
            <a href={CONTACTS.phoneHref}>
              <Phone />
              {CONTACTS.phoneDisplay}
            </a>
            <a href={CONTACTS.telegramHref} target="_blank" rel="noopener noreferrer">
              <Send />
              {CONTACTS.telegram}
            </a>
          </div>
        </Reveal>
        <div className="questions">
          {FAQ.map(({ q, a }, index) => {
            const expanded = open === index;
            return (
              <div key={q}>
                <h3>
                  <button
                    type="button"
                    id={`faq-btn-${index}`}
                    aria-expanded={expanded}
                    aria-controls={`faq-panel-${index}`}
                    onClick={() => setOpen(expanded ? null : index)}
                  >
                    {q}
                    <Plus />
                  </button>
                </h3>
                <div
                  className="fold"
                  id={`faq-panel-${index}`}
                  aria-hidden={!expanded}
                  aria-labelledby={`faq-btn-${index}`}
                  role="region"
                >
                  <div>
                    <p>{a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
