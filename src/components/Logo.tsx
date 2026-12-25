/** Outlines keep the wood-type lettering identical on the sign and the stationery. */
export function Wordmark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 672 160" fill="currentColor" className="wordmark">
      <path fillRule="evenodd" d="M24 0h60l24 160H69l-3-25H42l-3 25H0L24 0Zm30 31-9 76h18Z" />
      <path d="M111 70h55v31h-55zM177 0h92v160h-36V31h-20v129h-36z" />
      <path
        fillRule="evenodd"
        d="M280 0h50q42 0 42 40v28q0 40-42 40h-13v52h-37V0Zm37 29v50h7q12 0 12-13V42q0-13-12-13Z"
      />
      <path d="M380 0h33v84l31-84h34v160h-33V76l-31 84h-34zM489 0h36v62h20V0h36v160h-36V94h-20v66h-36zM588 0h84v32h-23v128h-38V32h-23z" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="brand">
      <svg viewBox="-32 -32 64 64" aria-hidden="true" className="brand-gear" fill="currentColor">
        <circle r="26.8" />
        {Array.from({ length: 14 }, (_, i) => (
          <path key={i} transform={`rotate(${(i * 360) / 14})`} d="M-4.7-25-3.35-31.5H3.35L4.7-25Z" />
        ))}
        <g className="brand-cut">
          <circle r="22.1" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path fillRule="evenodd" d="M-6.8-15H6.8L13 14H4.2l-.8-5h-6.8l-.8 5H-13ZM0-9-2.6 3H2.6Z" />
        </g>
      </svg>
      <Wordmark />
      <span className="sr-only">А-Принт</span>
    </span>
  );
}

export function PrintStar() {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 31" fill="currentColor" className="print-star">
      <path d="M16 0l3.9 11.3L32 11.6l-9.7 7.2L25.9 31 16 23.7 6.1 31l3.6-12.2L0 11.6l12.1-.3Z" />
    </svg>
  );
}
