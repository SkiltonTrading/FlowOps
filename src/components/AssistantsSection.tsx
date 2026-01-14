import { useEffect, useMemo, useRef, useState } from "react";
import { getAssistantsData, AssistantMessage } from "../content/assistantsData";
import { Language, translations } from "../content/translations";
import Reveal from "./Reveal";
import DemoRequestModal from "./DemoRequestModal";

type RenderedMessage =
  | {
      type: "text";
      text: string;
    }
  | {
      type: "list";
      title: string;
      items: string[];
    };

function classNames(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

const BUTTON_BG: Record<string, string> = {
  alfred: "bg-gradient-to-r from-[#93c5fd] to-[#60a5fa]",
  noa: "bg-gradient-to-r from-[#fde047] to-[#facc15]",
  guiom: "bg-gradient-to-r from-[#67e8f9] to-[#22d3ee]",
  vince: "bg-gradient-to-r from-[#fdba74] to-[#fb923c]",
  robert: "bg-gradient-to-r from-[#6ee7b7] to-[#34d399]",
};

const TEXT_COLORS: Record<string, string> = {
  alfred: "text-blue-800",
  noa: "text-amber-800",
  guiom: "text-cyan-800",
  vince: "text-orange-800",
  robert: "text-emerald-800",
};

const ACCENT_BG: Record<string, string> = {
  alfred: "bg-gradient-to-b from-blue-100 to-blue-200",
  noa: "bg-gradient-to-b from-amber-100 to-amber-200",
  guiom: "bg-gradient-to-b from-cyan-100 to-cyan-200",
  vince: "bg-gradient-to-b from-orange-100 to-orange-200",
  robert: "bg-gradient-to-b from-emerald-100 to-emerald-200",
};

const SCROLL_OFFSETS: Record<string, number> = {
  alfred: 0,
  noa: 0,
  guiom: 0,
  vince: 0,
  robert: 0,
};

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return reduced;
}

type AssistantsSectionProps = {
  language: Language;
};

export default function AssistantsSection({ language }: AssistantsSectionProps) {
  const t = translations[language].assistants;
  const assistants = getAssistantsData(language);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [displayedMessages, setDisplayedMessages] = useState<RenderedMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isFading, setIsFading] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const timeoutsRef = useRef<number[]>([]);
  const detailRef = useRef<HTMLDivElement | null>(null);
  const chatBottomRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const activeAssistant = useMemo(
    () => assistants.find((assistant) => assistant.id === activeId) ?? null,
    [activeId, assistants]
  );

  const handleAssistantSelect = (id: string) => {
    if (id === activeId) {
      setActiveId("");
      window.setTimeout(() => setActiveId(id), 0);
      return;
    }
    setActiveId(id);
  };

  useEffect(() => {
    timeoutsRef.current.forEach((timeoutId) => window.clearTimeout(timeoutId));
    timeoutsRef.current = [];
  }, [activeId]);

  useEffect(() => {
    if (!activeId) {
      setIsFading(false);
      return;
    }
    setIsFading(true);
    const timeout = window.setTimeout(() => setIsFading(false), 260);
    return () => window.clearTimeout(timeout);
  }, [activeId]);

  useEffect(() => {
    if (!activeAssistant) {
      setDisplayedMessages([]);
      setIsTyping(false);
      return;
    }

    const schedule = (fn: () => void, delay: number) => {
      const id = window.setTimeout(fn, delay);
      timeoutsRef.current.push(id);
    };

    setDisplayedMessages([]);

    if (prefersReducedMotion) {
      const fullMessages: RenderedMessage[] = activeAssistant.messages.map((message) =>
        message.type === "text"
          ? { type: "text", text: message.text }
          : { type: "list", title: message.title, items: [...message.items] }
      );
      setDisplayedMessages(fullMessages);
      setIsTyping(false);
      return;
    }

    setIsTyping(true);

    const typeMessages = (messages: AssistantMessage[], index = 0) => {
      if (index >= messages.length) {
        schedule(() => setIsTyping(false), 200);
        return;
      }

      const message = messages[index];

      if (message.type === "text") {
        let messageIndex = 0;
        setDisplayedMessages((prev) => {
          messageIndex = prev.length;
          return [...prev, { type: "text", text: "" }];
        });

        const fullText = message.text;
        const typeChar = (charIndex: number) => {
          setDisplayedMessages((prev) => {
            const next = [...prev];
            next[messageIndex] = { type: "text", text: fullText.slice(0, charIndex) };
            return next;
          });

          if (charIndex < fullText.length) {
            schedule(() => typeChar(charIndex + 1), 18);
          } else {
            schedule(() => typeMessages(messages, index + 1), 260);
          }
        };

        schedule(() => typeChar(1), 140);
        return;
      }

      let listIndex = 0;
      setDisplayedMessages((prev) => {
        listIndex = prev.length;
        return [...prev, { type: "list", title: "", items: [] }];
      });

      const titleText = message.title;
      const typeTitle = (charIndex: number) => {
        setDisplayedMessages((prev) => {
          const next = [...prev];
          const current = next[listIndex] as RenderedMessage;
          next[listIndex] = {
            type: "list",
            title: titleText.slice(0, charIndex),
            items: (current && "items" in current ? current.items : []) || [],
          };
          return next;
        });

        if (charIndex < titleText.length) {
          schedule(() => typeTitle(charIndex + 1), 18);
        } else {
          revealListItems(0);
        }
      };

      const revealListItems = (itemIndex: number) => {
        setDisplayedMessages((prev) => {
          const next = [...prev];
          next[listIndex] = {
            type: "list",
            title: titleText,
            items: message.items.slice(0, itemIndex),
          };
          return next;
        });

        if (itemIndex < message.items.length) {
          schedule(() => revealListItems(itemIndex + 1), 140);
        } else {
          schedule(() => typeMessages(messages, index + 1), 260);
        }
      };

      schedule(() => typeTitle(1), 140);
    };

    schedule(() => typeMessages(activeAssistant.messages, 0), 420);
  }, [activeAssistant, prefersReducedMotion]);

  useEffect(() => {
    if (!activeId || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const baseTarget = window.scrollY + rect.top;
    const offset = SCROLL_OFFSETS[activeId] ?? 0;
    window.scrollTo({ top: Math.max(baseTarget + offset, 0), behavior: "smooth" });
  }, [activeId]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.innerWidth >= 640) return;
    const detailEl = detailRef.current;
    if (!detailEl) return;
    window.requestAnimationFrame(() => {
      const rect = detailEl.getBoundingClientRect();
      if (!rect) return;
      const header = document.querySelector("header");
      const headerOffset = header instanceof HTMLElement ? header.offsetHeight : 0;
      const target = window.scrollY + rect.top - headerOffset - 144;
      window.scrollTo({ top: Math.max(target, 0), behavior: "smooth" });
    });
  }, [activeId]);

  return (
    <section id="assistants" ref={sectionRef} className="section bg-[color:var(--color-bg-card)]/60">
      <div className="container grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <Reveal className="space-y-6">
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">{t.eyebrow}</p>
            <h2 className="text-4xl font-bold">{t.title}</h2>
          </div>
          <div className="space-y-4 text-base text-slate-600 dark:text-slate-200">
            {t.intro.map((paragraph, index) => (
              <p key={paragraph} className={index === 2 ? "hidden sm:block" : undefined}>
                {paragraph}
              </p>
            ))}
          </div>
          <div className="hidden sm:block">
            <DemoRequestModal
              language={language}
              triggerLabel={t.cta}
              triggerClassName="group relative inline-flex items-center justify-center rounded-full bg-black px-[1.5rem] py-[0.9rem] text-[1.15rem] font-semibold text-white shadow-soft transition-colors duration-300 hover:bg-white hover:text-black dark:bg-white dark:text-black sm:px-5 sm:py-3 sm:text-sm"
            />
          </div>
        </Reveal>

        <Reveal delayMs={120} className="min-w-0">
          <div className="rounded-3xl border border-[var(--color-border)] bg-[color:var(--color-bg-card)] p-4 sm:p-5 shadow-soft">
            <div
              className="flex w-full max-w-full flex-nowrap gap-3 overflow-x-scroll pb-4 soft-scrollbar lg:flex-col lg:overflow-visible lg:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0 snap-x snap-mandatory touch-pan-x overscroll-x-contain"
              style={{ WebkitOverflowScrolling: "touch" }}
            >
              {assistants.map((assistant) => {
                const isActive = assistant.id === activeId;
                return (
                  <button
                    key={assistant.id}
                    type="button"
                    onClick={(event) => {
                      handleAssistantSelect(assistant.id);
                      event.currentTarget.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
                    }}
                    aria-selected={isActive}
                    className={classNames(
                      "relative flex w-[32vw] max-w-[160px] shrink-0 flex-col items-start gap-1 overflow-hidden rounded-2xl px-3 py-2 text-left text-base transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:w-auto sm:min-w-[200px] sm:flex-row sm:items-center sm:gap-3 sm:text-sm lg:w-full lg:max-w-none snap-start",
                      BUTTON_BG[assistant.id] ?? "bg-slate-200",
                      isActive && "shadow-soft ring-1 ring-black/5"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={classNames(
                        "pointer-events-none absolute inset-y-0 left-0 w-2 rounded-full opacity-90",
                        ACCENT_BG[assistant.id] ?? "bg-slate-200"
                      )}
                    />
                    <span
                      className={classNames(
                        "text-base font-semibold sm:text-sm",
                        TEXT_COLORS[assistant.id] ?? "text-slate-700"
                      )}
                    >
                      {assistant.name}
                    </span>
                    <span className="text-sm text-slate-700/80 sm:ml-auto sm:text-xs">{assistant.role}</span>
                  </button>
                );
              })}
            </div>

            {activeAssistant && (
              <div
                ref={detailRef}
                className={classNames(
                  "chat-text mt-4 rounded-2xl border border-[var(--color-border)] bg-slate-50/80 p-4 text-[0.7rem] shadow-inner transition-opacity duration-300 dark:bg-white/5 sm:text-sm",
                  isFading ? "opacity-0" : "opacity-100"
                )}
                aria-live="polite"
              >
                <div className="flex items-center gap-2 border-b border-[var(--color-border)] pb-3">
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-200">
                    {activeAssistant.name} - {activeAssistant.role}
                  </span>
                </div>
                <div className="mt-4 space-y-3">
                  {displayedMessages.map((message, index) => {
                    if (message.type === "list") {
                      return (
                        <div
                          key={`${activeAssistant.id}-list-${index}`}
                          className="w-full max-w-full rounded-2xl border border-[var(--color-border)] bg-white p-3 text-slate-700 shadow-sm sm:max-w-[90%] dark:bg-white/10 dark:text-slate-200 sm:text-sm"
                        >
                          <p className="font-semibold">{message.title}</p>
                          <ul className="mt-2 space-y-1 pl-4 text-xs text-slate-600 dark:text-slate-200">
                            {message.items.map((item) => (
                              <li key={item} className="list-disc">
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    }

                    return (
                      <div
                        key={`${activeAssistant.id}-text-${index}`}
                        className="w-full max-w-full rounded-2xl border border-[var(--color-border)] bg-white p-3 text-slate-700 shadow-sm sm:max-w-[90%] dark:bg-white/10 dark:text-slate-200 sm:text-sm"
                      >
                        <p className="whitespace-pre-line">
                          {message.text}
                          {isTyping && index === displayedMessages.length - 1 && (
                            <span className="ml-1 inline-block h-3 w-0.5 animate-pulse bg-slate-400" />
                          )}
                        </p>
                      </div>
                    );
                  })}
                  {!isTyping && displayedMessages.length > 0 && (
                    <div className="w-full max-w-full rounded-2xl border border-[var(--color-border)] bg-white p-3 text-slate-700 shadow-sm sm:max-w-[90%] dark:bg-white/10 dark:text-slate-200 sm:text-sm">
                      <p className="text-[0.7rem] sm:text-sm">
                        {t.chatCtaPrefix}{" "}
                        <DemoRequestModal
                          language={language}
                          triggerLabel={t.chatCtaLabel}
                          triggerClassName="inline-flex items-center text-sm font-semibold text-blue-600 underline decoration-transparent transition hover:decoration-blue-600"
                        />
                        {t.chatCtaSuffix}
                      </p>
                    </div>
                  )}
                  {isTyping && displayedMessages.length === 0 && (
                    <div className="flex max-w-[140px] items-center justify-start gap-1 rounded-2xl border border-[var(--color-border)] bg-white p-3 shadow-sm dark:bg-white/10">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.2s]"></span>
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.1s]"></span>
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400"></span>
                    </div>
                  )}
                </div>
                <div ref={chatBottomRef} className="h-6" />
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
