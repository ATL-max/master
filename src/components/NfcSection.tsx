import { CONTACTS, NFC_FACTS, NFC_STEPS, NFC_TARGETS } from "@/data/content";
import { cn } from "@/utils/cn";

import { ArrowUpRight } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function NfcSection() {
  return (
    <section id="nfc" className="relative overflow-hidden bg-ink py-20 text-paper md:py-28 xl:py-32">
      <div aria-hidden="true" className="noise" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-10 size-[480px] rounded-full bg-flame/15 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="dot-grid-light pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(70%_60%_at_75%_15%,black,transparent)]"
      />

      <div className="shell relative">
        <Reveal>
          <SectionHeading
            tone="light"
            num="02"
            label="NFC-метки"
            title={
              <>
                Одно касание
                <br className="hidden sm:block" />{" "} вместо тысячи слов
              </>
            }
            text="Метка — это маленький чип с антенной. Телефон считывает его на расстоянии пары сантиметров и сам открывает ссылку. Никаких приложений, QR-кодов и поиска в интернете."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 md:mt-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          <Reveal className="h-full">
            <div className="relative flex h-full flex-col overflow-hidden rounded-frame border border-white/12 bg-white/[0.035] p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-20 size-52 rounded-full bg-flame/20 blur-[60px]"
              />
              <p className="eyebrow relative text-paper/45">Куда может вести метка</p>

              <ul className="relative mt-6 divide-y divide-white/10 border-y border-white/10">
                {NFC_TARGETS.map((target, index) => (
                  <li key={target}>
                    <div className="group flex items-center justify-between gap-4 py-3.5">
                      <span className="flex items-baseline gap-3.5">
                        <span className="text-[10px] font-bold tracking-[0.16em] text-flame">
                          0{index + 1}
                        </span>
                        <span className="text-[15px] font-semibold text-paper/90 sm:text-[16px]">
                          {target}
                        </span>
                      </span>
                      <ArrowUpRight className="size-4 shrink-0 text-paper/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-flame" />
                    </div>
                  </li>
                ))}
              </ul>

              <div className="relative mt-7 flex flex-wrap gap-2">
                {NFC_FACTS.map((fact) => (
                  <span
                    key={fact}
                    className="rounded-full border border-white/15 px-3 py-1.5 text-[11.5px] font-semibold text-paper/60"
                  >
                    {fact}
                  </span>
                ))}
              </div>

              <p className="relative mt-6 text-[13.5px] leading-relaxed text-paper/45">
                Одна метка — одна ссылка. Для разных точек или сценариев делаем отдельные партии:
                у каждой будет свой адрес.
              </p>
            </div>
          </Reveal>

          <div>
            {NFC_STEPS.map((step, index) => (
              <Reveal key={step.num} delay={index * 70}>
                <div
                  className={cn(
                    "grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 py-6 sm:gap-x-8 sm:py-7",
                    index > 0 && "border-t border-white/12",
                  )}
                >
                  <span className="font-display text-[13px] font-bold leading-[1.7] tracking-[0.04em] text-flame">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="font-display text-[19px] font-bold leading-[1.15] tracking-[-0.025em] text-paper sm:text-[23px]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 max-w-[520px] text-[15px] leading-[1.65] text-paper/55">
                      {step.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal>
          <div className="relative mt-10 flex flex-col gap-7 overflow-hidden rounded-frame bg-flame p-6 text-ink sm:p-8 md:mt-14 md:flex-row md:items-center md:justify-between md:gap-10 md:p-10">
            <div aria-hidden="true" className="noise opacity-40" />
            <div className="relative max-w-[640px]">
              <p className="font-display text-[22px] font-bold leading-[1.1] tracking-[-0.03em] sm:text-[28px] lg:text-[34px]">
                Напечатаем метки и настроим их под ваш сценарий
              </p>
              <p className="mt-3 max-w-[500px] text-[14.5px] leading-relaxed text-ink/70">
                Тираж от 10 штук. Нужен только адрес ссылки — остальное сделаем сами.
              </p>
            </div>
            <div className="relative flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
              <a href="#calc" className="btn btn-ink btn-arrow">
                Подобрать метку
                <ArrowUpRight className="size-[18px]" />
              </a>
              <a
                href={CONTACTS.phoneHref}
                className="btn border-ink/25 text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper"
              >
                Позвонить
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
