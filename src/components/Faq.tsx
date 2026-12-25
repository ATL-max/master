import { useState } from "react";

import { CONTACTS, FAQ } from "@/data/content";
import { cn } from "@/utils/cn";

import { Phone, Plus, Send } from "./icons";
import { Reveal } from "./Reveal";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-20 md:py-28 xl:py-32">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-[112px]">
              <div className="flex items-center gap-3">
                <span className="eyebrow text-flame">07</span>
                <span className="h-px w-8 bg-ink/20" />
                <span className="eyebrow text-mute">Вопросы</span>
              </div>
              <h2 className="display-section mt-6">
                Коротко
                <br />
                о главном
              </h2>
              <p className="mt-6 max-w-[380px] text-[15px] leading-[1.65] text-mute">
                Не нашли ответ? Позвоните или напишите в Telegram — отвечаем в рабочее время и
                помогаем выбрать подходящий вариант.
              </p>
              <div className="mt-7 flex flex-col items-start gap-3">
                <a href={CONTACTS.phoneHref} className="link-underline text-[15px]">
                  <Phone className="size-4 text-flame" />
                  {CONTACTS.phoneDisplay}
                </a>
                <a
                  href={CONTACTS.telegramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-[15px]"
                >
                  <Send className="size-4 text-flame" />
                  Telegram {CONTACTS.telegram}
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <div className="border-b border-ink/12">
              {FAQ.map((item, index) => {
                const isOpen = open === index;
                return (
                  <div key={item.q} className="border-t border-ink/12">
                    <h3>
                      <button
                        type="button"
                        id={`faq-btn-${index}`}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${index}`}
                        onClick={() => setOpen(isOpen ? null : index)}
                        className="group flex w-full cursor-pointer items-start justify-between gap-5 py-5 text-left sm:gap-7 sm:py-6"
                      >
                        <span className="font-display text-[16.5px] font-bold leading-[1.28] tracking-[-0.02em] transition-colors duration-200 group-hover:text-flame sm:text-[19px]">
                          {item.q}
                        </span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            "mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-300",
                            isOpen
                              ? "rotate-45 border-flame bg-flame text-white"
                              : "border-ink/20 text-ink group-hover:border-ink",
                          )}
                        >
                          <Plus className="size-4" strokeWidth={2} />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={`faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`faq-btn-${index}`}
                      aria-hidden={!isOpen}
                      className={cn(
                        "grid transition-all duration-500 ease-out",
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-[640px] pb-6 pr-4 text-[15px] leading-[1.7] text-mute sm:pr-12">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
