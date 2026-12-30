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
      <path d="M4 9q2 3 0 6m4-8q3 5 0 10m4-12q4 7 0 14m4-16q5 9 0 18" />
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path strokeWidth="2.2" d="M2 12h19m-7-7 7 7-7 7" />
    </svg>
  );
}

export function ArrowUpRight(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 19 19 5M7 5h12v12" />
    </svg>
  );
}

export function CalculatorIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="1.5" width="17" height="21" rx="1.8" />
      <path fill="currentColor" stroke="none" d="M6.5 4.5h11v4h-11z" />
      <path
        strokeWidth="2"
        d="M7.5 12h.1m4.4 0h.1m4.4 0h.1m-9.1 3.5h.1m4.4 0h.1m4.4 0h.1M7.5 19h.1m4.4 0h.1m4.4 0h.1"
      />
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
      <path strokeWidth="2.2" d="M3 5h18M3 12h18M3 19h18" />
    </svg>
  );
}

export function Phone(props: IconProps) {
  return (
    <svg {...base(props)} fill="currentColor" stroke="none">
      <path d="M2.2 4.5 4.9 2a1.8 1.8 0 0 1 2.7.2l3 4.4c.5.7.4 1.7-.2 2.3l-2 2c1.4 2.2 3.1 3.9 5.3 5.2l2-2c.6-.6 1.5-.7 2.2-.2l4.2 2.8c1 .6 1 2 .3 2.8l-2.6 2.6c-1.4 1.3-6.3.7-12.6-5.6S.8 6 2.2 4.5Z" />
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
    <svg {...base(props)} fill="currentColor" stroke="none">
      <path d="M1.6 10.6 20.7 3c1.3-.5 2 .2 1.7 1.8l-3.1 15c-.3 1.2-1 1.4-2 .8L12 16.7l-2.6 2.5c-.3.3-.5.5-1 .5l.4-5.5L18.7 5.4c.5-.4-.1-.6-.6-.3L6.2 12.6l-4.6-1.5q-.8-.3 0-.5Z" />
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

export function WhatsApp(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 2a10 10 0 0 0-8.7 15L2 22l5-1.3A10 10 0 1 0 12 2Z" strokeWidth="2" />
      <path
        fill="currentColor"
        stroke="none"
        d="M7 7.6c.6-.8 1.1-.8 1.6-.8h.5q.5 0 .8.7l1 2.2c.1.4 0 .6-.2.9l-.9 1c.9 1.7 2.1 2.8 3.8 3.4l1-1.3c.2-.3.5-.4.9-.2l2.4 1.1c.3.2.4.5.2 1.2-.2 1.2-1.6 2.1-3.3 1.9-2-.3-4-1.5-5.5-3.1-2.3-2.3-3.9-5-2.3-7Z"
      />
    </svg>
  );
}

export function MaxIcon(props: IconProps) {
  return (
    <svg {...base(props)} fill="currentColor" stroke="none">
      <path
        fillRule="evenodd"
        d="M12.3 2.3C17.43 2.3 21.6 6.47 21.6 11.6c0 5.13-4.17 9.3-9.3 9.3-1.8 0-3.2-.4-4.4-1-1.8.8-3.5 1.5-4.4.8-.9-.7-.5-2.7-.5-4.9v-4.2C3 6.47 7.17 2.3 12.3 2.3Zm0 4.7a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2Z"
      />
    </svg>
  );
}

export function VkIcon(props: IconProps) {
  return (
    <svg {...base(props)} fill="currentColor" stroke="none">
      <path d="M13.16 18.5c-6.6 0-10.37-4.53-10.53-12.06h3.31c.11 5.53 2.54 7.87 4.47 8.35V6.44h3.12v4.77c1.91-.2 3.91-2.38 4.58-4.77h3.12c-.52 2.95-2.69 5.13-4.22 6.02 1.53.72 4.01 2.62 4.95 6.04h-3.43c-.74-2.29-2.57-4.07-4.99-4.31v4.31h-.38Z" />
    </svg>
  );
}
