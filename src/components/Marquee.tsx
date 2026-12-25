import { MARQUEE_ITEMS } from "@/data/content";

import { Spark } from "./icons";

/**
 * Бегущая строка с перечислением услуг (декоративный разделитель секций).
 * Каждая половина ленты состоит из двух проходов, чтобы на широких экранах
 * в конце цикла не появлялось пустого места.
 */
export function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-ink/10 bg-flame py-4 text-ink md:py-5">
      <div className="marquee">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 items-center"
            aria-hidden={copy === 1 ? "true" : undefined}
          >
            {[0, 1].map((pass) => (
              <div
                key={pass}
                className="flex shrink-0 items-center"
                aria-hidden={pass === 1 ? "true" : undefined}
              >
                {MARQUEE_ITEMS.map((item) => (
                  <span
                    key={item}
                    className="flex shrink-0 items-center gap-5 px-5 md:gap-7 md:px-7"
                  >
                    <span className="whitespace-nowrap font-display text-[15px] font-bold uppercase leading-none tracking-[-0.02em] md:text-[19px]">
                      {item}
                    </span>
                    <Spark className="size-3.5 shrink-0 md:size-4" strokeWidth={2.2} />
                  </span>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
