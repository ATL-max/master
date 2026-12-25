import { useEffect, useRef } from "react";

import { TAG_LABELS, type CaseItem } from "@/data/content";
import { useLockBody } from "@/lib/hooks";

import { ArrowRight, Close } from "./icons";

type CaseModalProps = {
  item: CaseItem;
  onClose: (quote: boolean) => void;
};

export function CaseModal({ item, onClose }: CaseModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  useLockBody(true);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="case-title"
      className="case-modal stock"
      onClose={(event) => onClose(event.currentTarget.returnValue === "quote")}
      onClick={(event) => {
        if (event.target === dialog.current) dialog.current?.close();
      }}
    >
      <div className="case-layout">
        <button
          className="case-close"
          type="button"
          autoFocus
          onClick={() => dialog.current?.close()}
          aria-label="Закрыть кейс"
        >
          <Close />
        </button>
        <div className="case-image">
          <img src={item.img} alt={item.imgAlt} style={{ objectPosition: item.imgPosition }} />
        </div>
        <div className="case-content">
          <p className="eyebrow">
            {item.year} / {item.tags.map((tag) => TAG_LABELS[tag]).join(", ")}
          </p>
          <h3 id="case-title">{item.title}</h3>
          <p>{item.short}</p>
          <h4>Задача</h4>
          <p>{item.task}</p>
          <h4>Что сделали</h4>
          <ul>
            {item.solution.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <dl className="case-facts">
            {item.facts.map(({ value, label }) => (
              <div key={label}>
                <dt>{value}</dt>
                <dd>{label}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => dialog.current?.close("quote")}
              className="btn btn-primary"
            >
              Хочу так же <ArrowRight />
            </button>
            <button type="button" onClick={() => dialog.current?.close()} className="btn btn-line">
              Закрыть
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
