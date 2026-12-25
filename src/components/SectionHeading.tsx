import type { ReactNode } from "react";

import { PrintStar } from "./Logo";

type SectionHeadingProps = {
  title: ReactNode;
  text?: ReactNode;
};

export function SectionHeading({ title, text }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <div className="section-heading-line">
        <span aria-hidden="true" className="rule" />
        <PrintStar />
        <h2 className="display-section impressed">{title}</h2>
        <PrintStar />
        <span aria-hidden="true" className="rule" />
      </div>
      {text && <p>{text}</p>}
    </div>
  );
}
