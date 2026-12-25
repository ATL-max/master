import { useState } from "react";

import { CASES, CASE_FILTERS, type CaseItem, type CaseTag } from "@/data/content";

import { CaseModal } from "./CaseModal";
import { ArrowUpRight } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Works({ onWantSame }: { onWantSame: (item: CaseItem) => void }) {
  const [filter, setFilter] = useState<CaseTag | null>(null);
  const [selected, setSelected] = useState<CaseItem | null>(null);
  const visible = filter ? CASES.filter(({ tags }) => tags.includes(filter)) : CASES;

  const finish = (quote: boolean) => {
    setSelected(null);
    if (quote && selected) {
      onWantSame(selected);
      requestAnimationFrame(() => document.getElementById("calc")?.scrollIntoView());
    }
  };

  return (
    <section id="works" className="section works stock">
      <div className="shell">
        <Reveal>
          <SectionHeading title="Наши работы" />
          <div className="portfolio-filter" role="group" aria-label="Фильтр проектов">
            {CASE_FILTERS.map(({ id, tag, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={filter === tag}
                onClick={() => setFilter(tag)}
              >
                {label}
              </button>
            ))}
          </div>
        </Reveal>

        <p className="sr-only" role="status">
          Показано проектов: {visible.length}
        </p>
        <div className="portfolio">
          {visible.map((item) => (
            <article key={item.id}>
              <div className="portfolio-photo">
                <img
                  src={item.img}
                  style={{ objectPosition: item.imgPosition }}
                  alt={item.imgAlt}
                  decoding="async"
                />
              </div>
              <div className="portfolio-title">
                <div>
                  <p className="eyebrow">{item.kind}</p>
                  <h3>{item.title}</h3>
                </div>
                <button
                  type="button"
                  aria-label={`Открыть кейс: ${item.title}`}
                  onClick={() => setSelected(item)}
                >
                  <span className="sr-only">Смотреть кейс</span>
                  <ArrowUpRight />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
      {selected && <CaseModal item={selected} onClose={finish} />}
    </section>
  );
}
