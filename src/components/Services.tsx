import cardArt from "@/assets/img/etch-cards.avif";
import nfcArt from "@/assets/img/etch-nfc.avif";
import pressArt from "@/assets/img/etch-print.avif";
import websiteArt from "@/assets/img/etch-web.avif";
import { EXTRA_SERVICES, SERVICE_CARDS } from "@/data/content";
import type { ServiceKey } from "@/data/pricing";

import { ArrowRight, ArrowUpRight } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const art = { nfc: nfcArt, site: websiteArt, cards: cardArt, print: pressArt };

type ServicesProps = {
  onPick: (key: ServiceKey) => void;
  onOrder: (text: string) => void;
};

export function Services({ onPick, onOrder }: ServicesProps) {
  return (
    <section id="services" className="section services">
      <div className="shell">
        <SectionHeading title="Наши услуги" />
        <div className="service-catalogue">
          {SERVICE_CARDS.map(({ key, title, description, price, priceNote, term }) => (
            <article key={key} className="service">
              <img src={art[key]} alt="" className="etching" />
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="service-price">
                <strong>{price}</strong>
                <span>{priceNote}</span>
                <span>{term}</span>
              </div>
              <a
                className="press-link"
                href={key === "print" ? "#print" : "#calc"}
                aria-label={key === "print" ? "Виды печати и цены" : `Рассчитать: ${title}`}
                onClick={() => {
                  if (key !== "print") onPick(key);
                }}
              >
                {key === "print" ? "Виды печати" : "Рассчитать"} <ArrowRight />
              </a>
            </article>
          ))}
        </div>
        <Reveal>
          <div className="other-services">
            {EXTRA_SERVICES.map(({ title, price, text }) => (
              <a
                key={title}
                href="#contact"
                onClick={() =>
                  onOrder(
                    `Здравствуйте! Интересует услуга «${title}». Прошу уточнить стоимость и сроки.`,
                  )
                }
              >
                <strong>
                  {title} <ArrowUpRight />
                </strong>
                <span>{text}</span>
                <b>{price}</b>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
