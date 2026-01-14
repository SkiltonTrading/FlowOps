import { useEffect, useRef, useState } from "react";
import { Language, translations } from "../content/translations";
import Reveal from "./Reveal";

type ProblemSolutionSectionProps = {
  language: Language;
};

export default function ProblemSolutionSection({ language }: ProblemSolutionSectionProps) {
  const t = translations[language].problem;
  const common = translations[language].common;
  const cards = [
    {
      title: t.problemCardTitle,
      bullets: t.problemPoints,
      dotClass: "bg-red-500",
      panelClass: "bg-red-50/60 dark:bg-red-500/5",
      hoverClass: "hover:bg-slate-50 dark:hover:bg-white/10",
    },
    {
      title: t.solutionCardTitle,
      bullets: t.solutionPoints,
      dotClass: "bg-emerald-600",
      panelClass: "bg-emerald-100/70 dark:bg-emerald-500/5",
      hoverClass: "hover:bg-slate-50 dark:hover:bg-white/10",
    },
  ];
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [cardHeight, setCardHeight] = useState<number | null>(null);

  useEffect(() => {
    const measureHeights = () => {
      const heights = cardRefs.current.map((card) => card?.offsetHeight ?? 0);
      const maxHeight = Math.max(0, ...heights);
      setCardHeight(maxHeight || null);
    };

    const raf = window.requestAnimationFrame(measureHeights);
    window.addEventListener("resize", measureHeights);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", measureHeights);
    };
  }, [cards.length]);

  const handleSliderScroll = () => {
    if (!sliderRef.current) return;
    const width = sliderRef.current.clientWidth;
    if (!width) return;
    const nextIndex = Math.round(sliderRef.current.scrollLeft / width);
    setActiveIndex(Math.max(0, Math.min(cards.length - 1, nextIndex)));
  };

  const scrollToCard = (index: number) => {
    if (!sliderRef.current) return;
    const width = sliderRef.current.clientWidth;
    sliderRef.current.scrollTo({ left: width * index, behavior: "smooth" });
    setActiveIndex(index);
  };

  return (
    <section id="features" className="section bg-[color:var(--color-bg-card)]/60" aria-labelledby="problem-title">
      <div className="container space-y-10">
        <Reveal className="space-y-4">
          <p className="!text-[14px] font-semibold uppercase tracking-[0.2em] text-slate-500 sm:!text-xs">
            {t.eyebrow}
          </p>
          <h2 id="problem-title" className="text-4xl font-bold">
            {t.title}
          </h2>
          <p className="max-w-3xl text-lg text-slate-600 dark:text-slate-200">{t.intro}</p>
        </Reveal>

        <div className="md:hidden space-y-4">
          <div
            ref={sliderRef}
            onScroll={handleSliderScroll}
            className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar -mx-4 px-4"
          >
            {cards.map((card, index) => (
              <div key={card.title} className="min-w-full snap-start">
                <div
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  className={`relative rounded-2xl border border-[var(--color-border)] p-6 shadow-sm ${card.panelClass}`}
                  style={cardHeight ? { minHeight: `${cardHeight}px` } : undefined}
                >
                  <span className="inline-flex items-center rounded-full border border-[var(--color-border)] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {card.title}
                  </span>
                  <ul className="mt-4 space-y-2 text-sm leading-snug text-slate-600 dark:text-slate-200">
                    {card.bullets.map((item) => (
                      <li
                        key={item}
                        className={`flex items-center gap-2 rounded-xl px-3 py-2 transition ${card.hoverClass}`}
                      >
                        <span className={`inline-flex h-1.5 w-1.5 shrink-0 rounded-full ${card.dotClass}`} />
                        <span className="!leading-tight">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-2">
            {cards.map((card, index) => (
              <button
                key={card.title}
                type="button"
                onClick={() => scrollToCard(index)}
                className={
                  index === activeIndex ? "h-3 w-3 rounded-full bg-slate-900" : "h-3 w-3 rounded-full bg-slate-300"
                }
                aria-label={`${common.goToCard} ${index + 1}`}
              />
            ))}
          </div>
        </div>
        <div className="hidden md:grid gap-6 lg:grid-cols-2 items-stretch">
          <Reveal delayMs={80} className="h-full">
            <div className="relative h-full rounded-2xl border border-[var(--color-border)] bg-red-50/60 p-6 shadow-soft dark:bg-red-500/5">
              <span className="inline-flex items-center rounded-full border border-[var(--color-border)] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                {t.problemCardTitle}
              </span>
              <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-200">
                {t.problemPoints.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 rounded-xl px-3 py-2 transition hover:bg-slate-50 hover:shadow-sm dark:hover:bg-white/10"
                  >
                    <span className="mt-2 inline-flex h-1.5 w-1.5 shrink-0 rounded-full bg-red-500"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delayMs={140} className="h-full">
            <div className="relative h-full rounded-2xl border border-[var(--color-border)] bg-emerald-100/70 p-6 shadow-soft dark:bg-emerald-500/5">
              <span className="inline-flex items-center rounded-full border border-[var(--color-border)] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                {t.solutionCardTitle}
              </span>
              <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-200">
                {t.solutionPoints.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 rounded-xl px-3 py-2 transition hover:bg-slate-50 hover:shadow-sm dark:hover:bg-white/10"
                  >
                    <span className="mt-2 inline-flex h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
