import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function base(props: IconProps) {
  return {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    ...props,
  };
}

export function Waves(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6.5 8.6a3.6 3.6 0 0 1 0 6.8M6.5 5.6a6.8 6.8 0 0 1 0 12.8M9.8 2.6a9.8 9.8 0 0 1 0 18.8" />
    </svg>
  );
}

export function ArrowUpRight(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}



export function Check(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m5 12.5 4.5 4.5L19 7" />
    </svg>
  );
}

export function Plus(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function Close(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function Menu(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 8h16M4 16h16" />
    </svg>
  );
}

export function Phone(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6.5 3.5h3l1.5 4-2 1.5a12.2 12.2 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" />
    </svg>
  );
}

export function Mail(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m3.8 7.5 8.2 5.8 8.2-5.8" />
    </svg>
  );
}

export function Send(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M21 3 3 10.5l7 2.6 2.6 7L21 3ZM10 13.1 14.4 8.7" />
    </svg>
  );
}

export function Pin(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function Clock(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3.2 1.9" />
    </svg>
  );
}

export function Copy(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="9" y="9" width="11" height="11" rx="2.5" />
      <path d="M5 15.5V6.5A2.5 2.5 0 0 1 7.5 4h8" />
    </svg>
  );
}

export function Lock(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="5.5" y="10.5" width="13" height="9.5" rx="2.2" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
    </svg>
  );
}

export function Monitor(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3" y="4.5" width="18" height="12.5" rx="2.2" />
      <path d="M8.5 20.5h7M12 17v3.5" />
    </svg>
  );
}

export function CardIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="2.6" y="5.4" width="18.8" height="13.2" rx="2.6" />
      <path d="M6.4 15h5M6.4 11.6h2.8M14.2 10.6h4M14.2 14h4" />
    </svg>
  );
}

export function Pen(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m4 20 1-4.6L16.5 4a2.1 2.1 0 0 1 3 3L8 18.5 4 20Z" />
      <path d="m14.5 6 3 3" />
    </svg>
  );
}

export function Printer(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M7 8V4h10v4M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2" />
      <rect x="7" y="14" width="10" height="7" rx="1.2" />
    </svg>
  );
}

export function Signboard(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="5" y="3.5" width="14" height="9" rx="1.6" />
      <path d="M12 12.5V20M8.5 20h7" />
    </svg>
  );
}

export function Spark(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />
    </svg>
  );
}



export function Layers(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m12 4 8.5 4.5L12 13 3.5 8.5 12 4Z" />
      <path d="m3.5 12.5 8.5 4.5 8.5-4.5M3.5 16.5 12 21l8.5-4.5" />
    </svg>
  );
}

export function Poster(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="4.5" y="3" width="15" height="18" rx="2" />
      <rect x="7.8" y="6.5" width="8.4" height="6" rx="0.8" />
      <path d="M7.8 16h8.4M7.8 18.5h5" />
    </svg>
  );
}

export function Banner(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <circle cx="6.2" cy="8.2" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="17.8" cy="8.2" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="6.2" cy="15.8" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="17.8" cy="15.8" r="0.8" fill="currentColor" stroke="none" />
      <path d="M8.5 12h7" />
    </svg>
  );
}

export function UvLamp(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 15.5h16l-1.6 4H5.6l-1.6-4Z" />
      <path d="M12 3.5v4M6.5 6l2.5 2.5M17.5 6 15 8.5M9 11.5h6" />
    </svg>
  );
}

export function WhatsApp(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5Z" />
      <path d="M8.8 8.4c.2-.4.4-.4.6-.4h.4c.2 0 .3 0 .5.4l.6 1.4c.1.2 0 .4-.1.5l-.4.5c-.2.2-.2.3-.1.5.4.8 1 1.4 1.8 1.8.2.1.4.1.5-.1l.5-.5c.2-.2.3-.2.5-.1l1.5.7c.3.1.4.3.4.5v.4c0 .2-.1.5-.4.6-.6.2-1.4.3-2.5-.2a8.7 8.7 0 0 1-2.8-1.8 8.2 8.2 0 0 1-1.7-2.6c-.5-1-.4-1.9-.2-2.4Z" />
    </svg>
  );
}
