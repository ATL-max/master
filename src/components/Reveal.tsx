import { useRef, type CSSProperties, type ReactNode } from "react";

import { useInView } from "@/lib/hooks";

type RevealProps = {
  children: ReactNode;
  delay?: number;
};

/** Мягкое появление блока при прокрутке. */
export function Reveal({ children, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, 0);

  return (
    <div
      ref={ref}
      className={visible ? "reveal is-visible" : "reveal"}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
