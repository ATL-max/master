import { useState } from "react";

import { CONTACTS, PRINT_SERVICES } from "@/data/content";

import { ArrowRight, Plus, WhatsApp } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const printInquiry =
  "Здравствуйте! Нужен расчёт печати.\nВид продукции: \nРазмеры: \nТираж: \nЕсть ли готовый макет: ";

export function PrintSection({ onOrder }: { onOrder: (text: string) => void }) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="print" className="section print-section">
      <div className="shell">
        <Reveal>
          <SectionHeading
            title="Широкоформатная и УФ-печать"
            text="Подбираем материалы для улицы и помещений, проверяем макеты и печатаем на своём оборудовании."
          />
        </Reveal>
        <div className="tariffs">
          {PRINT_SERVICES.map(
            ({ id, title, price, priceNote, term, orderDraft, description, specs }) => {
              const open = expandedId === id;
              return (
                <article className="tariff" key={id}>
                  <div className="tariff-line">
                    <h3>
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={`info-${id}`}
                        onClick={() => setExpandedId(open ? null : id)}
                      >
                        <Plus />
                        {title}
                      </button>
                    </h3>
                    <p className="tariff-material">{priceNote}</p>
                    <span className="tariff-term">{term}</span>
                    <strong>{price}</strong>
                    <a
                      href="#contact"
                      onClick={() => onOrder(orderDraft)}
                      className="press-link"
                      aria-label={`Заказать расчёт: ${title}`}
                    >
                      Заказать расчёт <ArrowRight />
                    </a>
                  </div>
                  <div className="fold" id={`info-${id}`} aria-hidden={!open}>
                    <div>
                      <div className="tariff-details">
                        <p>{description}</p>
                        <ul>
                          {specs.map((spec) => (
                            <li key={spec}>{spec}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              );
            },
          )}
        </div>
        <div className="print-enquiry">
          <p>Нужен другой формат?</p>
          <div>
            <a href="#contact" onClick={() => onOrder(printInquiry)} className="btn btn-ink">
              Прислать размеры на расчёт <ArrowRight />
            </a>
            <a
              href={`${CONTACTS.whatsappHref}?text=${encodeURIComponent(printInquiry)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-line"
            >
              <WhatsApp /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
