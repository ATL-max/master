import { useEffect, useRef } from "react";

import { LEGAL_DOCS, type LegalDocId } from "@/data/legal";
import { useLockBody } from "@/lib/hooks";

import { Close } from "./icons";

type LegalModalProps = {
  docId: LegalDocId;
  onSelect: (id: LegalDocId) => void;
  onClose: () => void;
};

const DOC_IDS: LegalDocId[] = ["policy", "consent"];

export function LegalModal({ docId, onSelect, onClose }: LegalModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const doc = LEGAL_DOCS[docId];

  useLockBody(true);

  useEffect(() => {
    const el = dialog.current;
    if (el && !el.open) el.showModal();
  }, []);

  useEffect(() => {
    if (body.current) body.current.scrollTop = 0;
  }, [docId]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="legal-title"
      className="legal-modal stock"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialog.current) dialog.current?.close();
      }}
    >
      <div className="legal-shell">
        <div className="legal-head">
          <div className="legal-tabs" role="tablist" aria-label="Правовые документы">
            {DOC_IDS.map((id) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={docId === id}
                onClick={() => onSelect(id)}
              >
                {LEGAL_DOCS[id].shortTitle}
              </button>
            ))}
          </div>
          <button
            className="case-close legal-close"
            type="button"
            autoFocus
            onClick={() => dialog.current?.close()}
            aria-label="Закрыть документ"
          >
            <Close />
          </button>
        </div>

        <div className="legal-body" ref={body} tabIndex={0} role="region" aria-label={doc.title}>
          <p className="eyebrow">{doc.subtitle}</p>
          <h3 id="legal-title">{doc.title}</h3>
          {doc.blocks.map((block, idx) => {
            if (block.type === "h") return <h4 key={idx}>{block.text}</h4>;
            if (block.type === "list") {
              return (
                <ul key={idx}>
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            }
            return <p key={idx}>{block.text}</p>;
          })}
        </div>

        <div className="legal-foot">
          <button type="button" onClick={() => dialog.current?.close()} className="btn btn-line btn-sm">
            Закрыть
          </button>
        </div>
      </div>
    </dialog>
  );
}
