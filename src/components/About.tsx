import {
  ABOUT_FACTS,
  CONTACTS,
  PROCESS_STEPS,
  REVIEWS,
  WORKSHOP_IMAGE,
  WORKSHOP_IMAGE_ALT,
} from "@/data/content";

import { ArrowUpRight } from "./icons";
import { PrintStar } from "./Logo";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="section about">
      <div className="shell">
        <div className="workshop">
          <Reveal>
            <div className="workshop-photo">
              <img src={WORKSHOP_IMAGE} alt={WORKSHOP_IMAGE_ALT} decoding="async" />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <p className="kicker">
              <PrintStar /> {CONTACTS.city}
            </p>
            <h2 className="display-section impressed">О мастерской</h2>
            <p className="workshop-story">
              За 12 лет в «А-Принт» мы выполнили больше 600 заказов. Начинали с листовок и визиток, а
              теперь помогаем бизнесу с оформлением витрин, делаем сайты и программируем NFC-метки.
            </p>
            <ul>
              {ABOUT_FACTS.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
            <div className="reviews">
              {Object.values(REVIEWS).map(({ name, writeUrl, writeLabel, reviewsUrl, readLabel }) => (
                <div key={name}>
                  <a
                    className="review-source"
                    href={reviewsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {readLabel}
                    <ArrowUpRight />
                  </a>
                  <a className="review-write" href={writeUrl} target="_blank" rel="noopener noreferrer">
                    {writeLabel}
                  </a>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal>
          <div className="process">
            <h3>Как проходит работа</h3>
            <ol>
              {PROCESS_STEPS.map(({ num, title, text }) => (
                <li key={num}>
                  <h4>
                    <span>{num}</span> {title}
                  </h4>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
