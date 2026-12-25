import illustration from "@/assets/img/studio.avif";

import { ArrowRight, CalculatorIcon } from "./icons";
import { PrintStar, Wordmark } from "./Logo";

function Ribbon() {
  return (
    <div className="ribbon">
      <svg aria-hidden="true" viewBox="0 0 640 82" fill="currentColor" className="impressed">
        <path d="M0 17h77v64H0l17-32zM640 17h-77v64h77l-17-32z" />
        <path d="M48 64l29 17V43H48zM592 64l-29 17V43h29z" fill="#691d18" />
        <path d="M48 0h544v64H48z" />
      </svg>
      <span>Мастерская рекламы</span>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="press-hero" aria-label="А-Принт">
      <div className="panorama" aria-hidden="true">
        <img src={illustration} alt="" width="1760" height="704" fetchPriority="high" />
        <img src={illustration} alt="" width="1760" height="704" />
      </div>

      <div className="poster">
        <div className="poster-crest" aria-hidden="true">
          <span className="rule" />
          <PrintStar />
          <PrintStar />
          <PrintStar />
          <span className="rule" />
        </div>
        <h1>
          <span className="sr-only">А-Принт</span>
          <Wordmark />
        </h1>
        <Ribbon />
        <p className="poster-copy">
          Печатаем визитки и баннеры, создаём сайты и&nbsp;NFC-метки для бизнеса в&nbsp;Новосибирске
        </p>
        <div className="poster-actions">
          <a href="#calc" className="btn btn-primary">
            <CalculatorIcon />
            Рассчитать стоимость
          </a>
          <a href="#works" className="btn btn-line">
            Наши работы
            <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}
