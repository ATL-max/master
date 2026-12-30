import { useState } from "react";

import { CONTACTS, PRINT_SERVICES } from "@/data/content";
import { formatMoney } from "@/data/pricing";

import { ArrowRight, MaxIcon, Plus, WhatsApp } from "./icons";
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
            text="Печатаем на бумаге, плёнке, пластике и майках. Подберём материал и проверим макет перед печатью."
          />
        </Reveal>
        <div className="tariffs">
          {PRINT_SERVICES.map((service) => {
            const { id, title, orderDraft, description, specs } = service;
            const open = expandedId === id;
            const hasMinimum = "minimumOrder" in service;
            const price = hasMinimum ? formatMoney(service.minimumOrder) : service.price;
            const draft = hasMinimum ? `${orderDraft}\nМинимальный заказ: ${price}` : orderDraft;
            return (
              <article className="tariff" key={id}>
                <div className={hasMinimum ? "tariff-line tariff-by-order" : "tariff-line"}>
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
                  {hasMinimum ? (
                    <span className="tariff-minimum">Минимальный заказ</span>
                  ) : (
                    <>
                      <p className="tariff-material">{service.priceNote}</p>
                      <span className="tariff-term">{service.term}</span>
                    </>
                  )}
                  <strong>{price}</strong>
                  <a
                    href="#contact"
                    onClick={() => onOrder(draft)}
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
          })}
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
            <a
              href={CONTACTS.maxHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-line"
            >
              <MaxIcon /> MAX
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
