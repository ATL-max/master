import { Reveal } from "@/components/Reveal";
import { ArrowUpRight, Mail, Pin, Send, WhatsApp } from "@/components/icons";
import { CONTACTS, REVIEWS } from "@/data/content";
import { cn } from "@/utils/cn";
import { V2Head } from "@/v2/V2ui";

const PLATFORMS = [
  { key: "yandex", data: REVIEWS.yandex, badge: "bg-sun text-night" },
  { key: "gis", data: REVIEWS.gis, badge: "bg-gis text-night" },
] as const;

/** Отзывы: ссылки на карточки и формы отзывов в Яндекс Картах и 2ГИС. */
export function V2Reviews() {
  return (
    <section id="reviews" className="relative py-20 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 size-[520px] -translate-x-1/2 rounded-full bg-signal/[0.07] blur-[120px]"
      />

      <div className="shell relative">
        <Reveal>
          <V2Head
            label="отзывы"
            title={
              <>
                Отзывы — на картах,
                <br className="hidden sm:block" />{" "}
                которым доверяют
              </>
            }
            text="Мы не прячем обратную связь: почитать отзывы и оставить свой можно на Яндекс Картах и в 2ГИС. Это помогает и нам, и тем, кто выбирает исполнителя."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 md:mt-14 lg:grid-cols-2">
          {PLATFORMS.map((platform, index) => (
            <Reveal key={platform.key} delay={index * 80} className="h-full">
              <article className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-panel p-6 sm:p-8">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-3 -top-12 select-none text-[170px] font-extrabold leading-none text-white/[0.04]"
                >
                  ★
                </span>

                <div className="relative flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "grid size-11 shrink-0 place-items-center rounded-xl",
                      platform.badge,
                    )}
                  >
                    <Pin className="size-5" strokeWidth={2} />
                  </span>
                  <div>
                    <h3 className="text-[21px] font-extrabold leading-none tracking-[-0.025em] text-white">
                      {platform.data.name}
                    </h3>
                    <p className="mono mt-1.5 text-white/40">{platform.data.sub}</p>
                  </div>
                </div>

                <p className="relative mt-5 max-w-[460px] text-[15px] leading-[1.65] text-white/60">
                  {platform.data.text}
                </p>

                <div className="relative mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                  <a
                    href={platform.data.writeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="v2-btn v2-btn--signal v2-btn--sm"
                  >
                    {platform.data.writeLabel}
                    <ArrowUpRight className="v2-arrow size-4" />
                  </a>
                  <a
                    href={platform.data.reviewsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="v2-btn v2-btn--line v2-btn--sm"
                  >
                    {platform.data.readLabel}
                  </a>
                </div>

                <p className="mono relative mt-5 text-white/30">откроется в новой вкладке</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80}>
          <div className="mt-5 flex flex-col gap-6 rounded-3xl border border-white/10 bg-panel p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-[20px] font-extrabold leading-tight tracking-[-0.025em] text-white">
                Удобнее написать напрямую?
              </p>
              <p className="mt-2 max-w-[440px] text-[14px] leading-relaxed text-white/50">
                Ответим в WhatsApp, Telegram или на почту — как вам удобнее. Поможем выбрать метки,
                сайт или тираж.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={CONTACTS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="v2-btn v2-btn--wa v2-btn--sm"
              >
                <WhatsApp className="size-4" />
                WhatsApp
              </a>
              <a
                href={CONTACTS.telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="v2-btn v2-btn--line v2-btn--sm"
              >
                <Send className="size-4" />
                Telegram
              </a>
              <a href={`mailto:${CONTACTS.email}`} className="v2-btn v2-btn--line v2-btn--sm">
                <Mail className="size-4" />
                {CONTACTS.email}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
