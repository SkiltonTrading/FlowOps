import {
  BanknotesIcon,
  Bars3Icon,
  BuildingOffice2Icon,
  ChevronRightIcon,
  CodeBracketIcon,
  CubeIcon,
  HomeIcon,
  ShieldCheckIcon,
  Squares2X2Icon,
  TruckIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ComponentType, SVGProps } from "react";
import { MacroModuleId, getMacroModules } from "../content/modules";
import { getModulesData } from "../content/modulesData";
import { Language, translations } from "../content/translations";
import { getSubmoduleDescriptions } from "../content/submoduleDescriptions";
import ModulesSection from "./ModulesSection";
import AssistantsSection from "./AssistantsSection";
import ProblemSolutionSection from "./ProblemSolutionSection";
import Reveal from "./Reveal";
import DemoRequestModal from "./DemoRequestModal";
import LightboxImage from "./LightboxImage";

const NAV_ITEMS = ["features", "modules", "forWho", "implementation", "pricing", "faq"] as const;

const MODULE_ICONS: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  finance: BanknotesIcon,
  hrm: UsersIcon,
  tms: TruckIcon,
  wms: CubeIcon,
  vms: ShieldCheckIcon,
  fms: Squares2X2Icon,
  devmonitor: CodeBracketIcon,
};

const MODULE_TEXT_COLORS: Record<string, string> = {
  finance: "text-blue-800",
  hrm: "text-amber-800",
  tms: "text-cyan-800",
  wms: "text-emerald-800",
  vms: "text-orange-800",
  fms: "text-indigo-800",
  devmonitor: "text-red-800",
};

const MODULE_LIGHT_BG: Record<string, string> = {
  finance: "bg-blue-50",
  hrm: "bg-amber-50",
  tms: "bg-cyan-50",
  wms: "bg-emerald-50",
  vms: "bg-orange-50",
  fms: "bg-indigo-50",
  devmonitor: "bg-red-50",
};

const MODULE_MID_BG: Record<string, string> = {
  finance: "bg-blue-100",
  hrm: "bg-amber-100",
  tms: "bg-cyan-100",
  wms: "bg-emerald-100",
  vms: "bg-orange-100",
  fms: "bg-indigo-100",
  devmonitor: "bg-red-100",
};

const MODULE_DARK_BG: Record<string, string> = {
  finance: "bg-gradient-to-br from-[#1d4ed8] to-[#1e40af]",
  hrm: "bg-gradient-to-br from-[#b45309] to-[#92400e]",
  tms: "bg-gradient-to-br from-[#0e7490] to-[#155e75]",
  wms: "bg-gradient-to-br from-[#047857] to-[#065f46]",
  vms: "bg-gradient-to-br from-[#c2410c] to-[#9a3412]",
  fms: "bg-gradient-to-br from-[#6d28d9] to-[#5b21b6]",
  devmonitor: "bg-gradient-to-br from-[#b91c1c] to-[#991b1b]",
};

const IMPLEMENTATION_STEP_COLORS = [
  "bg-gradient-to-r from-[#ef4444] to-[#dc2626]",
  "bg-gradient-to-r from-[#f97316] to-[#ea580c]",
  "bg-gradient-to-r from-[#3b82f6] to-[#2563eb]",
  "bg-gradient-to-r from-[#10b981] to-[#059669]",
];

const MODULE_HERO_IMAGES: Record<string, string> = {
  finance: "/modules/finance-hero.png",
  hrm: "/modules/hrm-hero.png",
  tms: "/modules/tms-hero.png",
  wms: "/modules/finance-hero.png",
  vms: "/modules/vms-hero.png",
  fms: "/modules/fms-hero.png",
  devmonitor: "/modules/devmonitor-hero.png",
};


function classNames(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

function LanguageToggle({
  language,
  onLanguageChange,
}: {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}) {
  const [open, setOpen] = useState(false);
  const t = translations[language].language;
  const languages: Language[] = ["nl", "en"];
  const renderFlag = (lang: Language) =>
    lang === "nl" ? (
      <svg viewBox="0 0 3 2" className="h-6 w-6 rounded-sm" aria-hidden="true">
        <rect width="3" height="0.67" fill="#ae1c28" />
        <rect y="0.67" width="3" height="0.67" fill="#fff" />
        <rect y="1.34" width="3" height="0.66" fill="#21468b" />
      </svg>
    ) : (
      <svg viewBox="0 0 60 30" className="h-6 w-6 rounded-sm" aria-hidden="true">
        <clipPath id="uk-clip">
          <path d="M0 0h60v30H0z" />
        </clipPath>
        <g clipPath="url(#uk-clip)">
          <path fill="#012169" d="M0 0h60v30H0z" />
          <path
            fill="#FFF"
            d="M7 0h6L0 10V7L7 0zm46 0h-6l13 10V7L53 0zM0 23v-3l13 10h-6L0 23zm60-3v3l-7 7h-6l13-10z"
          />
          <path
            fill="#C8102E"
            d="M0 6l20 14h-4L0 9V6zm60 0v3l-16 11h-4l20-14zM0 24l16-11h4L0 27v-3zm60 0l-20-14h4l16 11v3z"
          />
          <path fill="#FFF" d="M24 0h12v30H24zM0 9h60v12H0z" />
          <path fill="#C8102E" d="M26 0h8v30h-8zM0 11h60v8H0z" />
        </g>
      </svg>
    );
  useEffect(() => {
    if (!open) return;
    const handleScroll = () => {
      if (window.innerWidth < 768) {
        setOpen(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [open]);
  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[color:var(--color-bg-card)] px-3 py-1.5 text-sm font-semibold shadow-sm transition hover:-translate-y-0.5"
        aria-label={t.chooserLabel}
      >
        {renderFlag(language)}
        <ChevronRightIcon className={classNames("h-4 w-4 transition", open && "rotate-90")} />
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-28 rounded-2xl border border-[var(--color-border)] bg-[color:var(--color-bg-card)] p-2 shadow-soft">
          {languages.map((lang) => (
            <button
              key={lang}
              onClick={() => {
                onLanguageChange(lang);
                setOpen(false);
              }}
              className={classNames(
                "flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm transition hover:bg-slate-50 dark:hover:bg-white/10",
                language === lang && "bg-slate-100 dark:bg-white/10 font-semibold"
              )}
              aria-label={`${t.switchTo} ${lang.toUpperCase()}`}
            >
              {renderFlag(lang)}
              <span className="uppercase">{lang}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Header({
  language,
  onLanguageChange,
  moduleLinks,
}: {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  moduleLinks: Array<{ id: string; name: string }>;
}) {
  const t = translations[language];
  const menu = t.menu;
  const [menuOpen, setMenuOpen] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const lastScrollY = useRef(0);
  const shouldHideHeader = isCompact && !menuOpen;

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    const handleScroll = () => {
      const currentY = window.scrollY;
      const scrollingDown = currentY > lastScrollY.current;
      setIsCompact(scrollingDown && currentY > 80);
      lastScrollY.current = currentY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={classNames(
          "sticky top-0 z-30 border-b border-[var(--color-border)] bg-[color:var(--color-bg)] transition-transform duration-500 ease-out",
          shouldHideHeader ? "-translate-y-full md:translate-y-0" : "translate-y-0"
        )}
      >
        <div className="container flex items-center justify-between py-4">
          <a
            href="#"
            onClick={(event) => {
              event.preventDefault();
              if (window.location.hash.startsWith("#/")) {
                window.location.hash = "";
              }
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center font-semibold tracking-tight"
          >
            <img src="/logo-light.svg" alt={t.nav.logoAlt} className="h-8 w-auto" />
          </a>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            {NAV_ITEMS.map((key) => (
              <a
                key={key}
                href={`#${key}`}
                className="transition hover:text-blue-600"
                aria-label={t.nav[key as keyof typeof t.nav]}
              >
                {t.nav[key as keyof typeof t.nav]}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <LanguageToggle language={language} onLanguageChange={onLanguageChange} />
            <div className="relative">
              <button
                onClick={() => setMenuOpen((open) => !open)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] bg-[color:var(--color-bg-card)] shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft"
                aria-label={menu.openModulesMenu}
                aria-expanded={menuOpen}
              >
                <Bars3Icon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>
      <div
        className={classNames(
          "fixed inset-0 z-40 bg-black/40 transition-opacity",
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={() => setMenuOpen(false)}
        aria-hidden={!menuOpen}
      />
      <aside
        className={classNames(
          "fixed inset-y-0 right-0 z-50 flex h-full flex-col gap-6 border-l border-[var(--color-border)] bg-[color:var(--color-bg-card)] p-6 transition-transform duration-300",
          menuOpen ? "translate-x-0 shadow-2xl" : "translate-x-full shadow-none"
        )}
        style={{ width: "min(100vw, 320px)" }}
        aria-hidden={!menuOpen}
      >
        <div className="flex items-center justify-end">
          <button
            onClick={() => setMenuOpen(false)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-2xl text-black transition hover:text-red-600 sm:h-8 sm:w-8 sm:text-xl"
              aria-label={menu.closeMenu}
            >
              &times;
          </button>
        </div>
        <div className="space-y-3">
          <a
            href="#"
            className="flex w-full items-center gap-2 rounded-full bg-emerald-50 px-4 py-3 text-sm font-semibold uppercase tracking-wide text-emerald-700 transition hover:bg-emerald-100 sm:px-3 sm:py-2 sm:text-xs"
            onClick={(event) => {
              event.preventDefault();
              if (window.location.hash.startsWith("#/")) {
                window.location.hash = "";
              }
              setMenuOpen(false);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <HomeIcon className="h-5 w-5 sm:h-4 sm:w-4" />
            {menu.home}
          </a>
          <p className="flex w-full items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-red-700 sm:px-3 sm:py-1 sm:text-xs">
            <Squares2X2Icon className="h-5 w-5 sm:h-4 sm:w-4" />
            {menu.modules}
          </p>
          <div className="space-y-1">
            {moduleLinks.map((module) => (
              <a
                key={module.id}
                href={`#/modules/${module.id}`}
                className="block rounded-xl px-4 py-3 text-base font-semibold text-slate-700 transition hover:bg-red-50 sm:px-3 sm:py-2 sm:text-sm"
                onClick={() => setMenuOpen(false)}
              >
                {module.name}
              </a>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <p className="flex w-full items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-blue-700 sm:px-3 sm:py-1 sm:text-xs">
            <BuildingOffice2Icon className="h-5 w-5 sm:h-4 sm:w-4" />
            {menu.sectors}
          </p>
          <div className="space-y-1">
            <a
              href="#/accountantskantoren"
              className="block rounded-xl px-4 py-3 text-base font-semibold text-slate-700 transition hover:bg-blue-50 sm:px-3 sm:py-2 sm:text-sm"
              onClick={() => setMenuOpen(false)}
            >
              {menu.accountants}
            </a>
            <a
              href="#"
              className="block rounded-xl px-4 py-3 text-base font-semibold text-slate-700 transition hover:bg-blue-50 sm:px-3 sm:py-2 sm:text-sm"
              onClick={(event) => {
                event.preventDefault();
                if (window.location.hash.startsWith("#/")) {
                  window.location.hash = "";
                }
                setMenuOpen(false);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              {menu.other}
            </a>
          </div>
        </div>
      </aside>
      <button
        onClick={() => setMenuOpen(true)}
        className={classNames(
          "fixed right-4 top-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-border)] bg-[color:var(--color-bg-card)] shadow-soft transition-all duration-500 ease-out hover:-translate-y-0.5 md:hidden",
          shouldHideHeader ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 -translate-y-2"
        )}
        aria-label={menu.openMenu}
      >
        <Bars3Icon className="h-6 w-6" />
      </button>
    </>
  );
}

function HeroSection({ language }: { language: Language }) {
  const t = translations[language].hero;
  return (
    <section id="hero" className="section" aria-labelledby="hero-title">
      <div className="container grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-4 sm:gap-6">
          <Reveal className="space-y-6">
            <h1 id="hero-title" className="text-5xl font-bold leading-tight sm:text-6xl lg:text-5xl">
              <span className="block sm:inline">{t.title.split("\n")[0]}</span>{" "}
              <span className="block sm:inline">{t.title.split("\n")[1]}</span>
            </h1>
            <p className="hero-subtitle max-w-3xl text-lg leading-snug text-slate-600 dark:text-slate-200 sm:leading-normal">
              {t.subtitle}
            </p>
          </Reveal>
          <Reveal delayMs={80}>
            <ul className="hidden grid gap-3 text-sm text-slate-700 sm:grid sm:grid-cols-2 sm:text-base">
              {t.bullets.map((item) => (
                <li
                  key={item}
                  className="flex min-h-[88px] items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[color:var(--color-bg-card)] p-3 shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-soft"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-500/10 text-sm font-semibold leading-none text-green-600">
                    {"\u2713"}
                  </span>
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delayMs={140}>
            <div className="flex flex-wrap items-center gap-4">
              <DemoRequestModal
                language={language}
                triggerLabel={t.primaryCta}
                triggerClassName="group relative inline-flex items-center justify-center rounded-full bg-black px-[1.5rem] py-[0.9rem] text-[1.15rem] font-semibold text-white shadow-soft transition-colors duration-300 hover:bg-white hover:text-black dark:bg-white dark:text-black sm:px-5 sm:py-3 sm:text-sm"
              />
              <a
                href="#modules"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] px-[1.5rem] py-[0.9rem] text-[1.15rem] font-semibold transition hover:border-slate-900 sm:px-5 sm:py-3 sm:text-sm"
              >
                {t.secondaryCta}
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal delayMs={120}>
          <div className="relative">
            <div className="absolute -left-6 -top-8 h-32 w-32 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 blur-3xl opacity-30"></div>
            <LightboxImage
              src="/hero-dashboard.png"
              alt={t.imageAlt}
              className="h-72 w-full rounded-2xl object-cover transition-transform duration-300 hover:scale-[1.03] sm:h-80 lg:h-[360px]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function WhatIsFlowOpsSection({ language }: { language: Language }) {
  const t = translations[language].whatIs;
  return (
    <section className="section" aria-labelledby="what-is-title">
      <div className="container space-y-8">
        <Reveal className="max-w-3xl space-y-5">
          <h2 id="what-is-title" className="text-4xl font-bold">
            {t.title}
            <span className="block text-xl font-semibold text-slate-600 dark:text-slate-200">{t.subLabel}</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-200">{t.intro}</p>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {t.columns.map((col) => (
            <Reveal key={col.title} delayMs={80}>
              <div className="rounded-2xl border border-[var(--color-border)] bg-[color:var(--color-bg-card)] p-5 shadow-sm">
                <h3 className="text-lg font-semibold">{col.title}</h3>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-200">{col.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ForWhoSection({ language }: { language: Language }) {
  const t = translations[language].forWho;
  const common = translations[language].common;
  const cardStyles = [
    { colorClass: "bg-gradient-to-r from-[#3b82f6] to-[#2563eb]", hoverBg: "rgba(59, 130, 246, 0.08)" },
    { colorClass: "bg-gradient-to-r from-[#10b981] to-[#059669]", hoverBg: "rgba(16, 185, 129, 0.08)" },
    { colorClass: "bg-gradient-to-r from-[#f97316] to-[#ea580c]", hoverBg: "rgba(249, 115, 22, 0.08)" },
    { colorClass: "bg-gradient-to-r from-[#ef4444] to-[#dc2626]", hoverBg: "rgba(239, 68, 68, 0.08)" },
  ];
  const cards = t.cards.map((card, index) => ({ ...card, ...cardStyles[index] }));
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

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
    <section id="forWho" className="section bg-[color:var(--color-bg-card)]/60" aria-labelledby="for-who-title">
      <div className="container space-y-8">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <h2 id="for-who-title" className="text-4xl font-bold">
                {t.title}
              </h2>
            </div>
          </Reveal>
        <Reveal className="max-w-3xl space-y-4 text-slate-600 dark:text-slate-200">
          <p>{t.intro}</p>
          <p className="font-semibold text-slate-900 dark:text-white">{t.lead}</p>
        </Reveal>
        <div className="md:hidden space-y-4">
          <div
            ref={sliderRef}
            onScroll={handleSliderScroll}
            className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar -mx-4 px-4"
          >
            {cards.map((card) => (
              <div key={card.title} className="min-w-full snap-start">
                <div
                  className="rounded-2xl border border-[var(--color-border)] bg-[color:var(--color-bg-card)] p-5 shadow-sm h-full"
                  style={{ "--card-hover": card.hoverBg } as React.CSSProperties}
                >
                  <h3 className="text-[1.2rem] font-semibold sm:text-sm">{card.title}</h3>
                  <div className={`mt-2 h-1.5 w-16 rounded-full ${card.colorClass}`} />
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-200">{card.body}</p>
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
                className={classNames(
                  "h-3 w-3 rounded-full transition",
                  index === activeIndex ? "bg-slate-900" : "bg-slate-300"
                )}
                aria-label={`${common.goToCard} ${index + 1}`}
              />
            ))}
          </div>
        </div>
        <div className="hidden md:grid gap-5 md:grid-cols-2 items-stretch">
          {cards.map((card) => (
            <Reveal key={card.title} delayMs={80} className="h-full">
              <div
                className="rounded-2xl border border-[var(--color-border)] bg-[color:var(--color-bg-card)] p-5 shadow-sm h-full transition-colors hover:bg-[var(--card-hover)]"
                style={{ "--card-hover": card.hoverBg } as React.CSSProperties}
              >
                <h3 className="text-lg font-semibold">{card.title}</h3>
                <div className={`mt-2 h-1.5 w-16 rounded-full ${card.colorClass}`} />
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-200">{card.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ModulesSliderSection({
  language,
  selectedModuleId,
  onSelectModule,
}: {
  language: Language;
  selectedModuleId: MacroModuleId;
  onSelectModule: (id: MacroModuleId) => void;
}) {
  const t = translations[language].modules;
  const modules = getMacroModules(language);
  const selected = useMemo(
    () => modules.find((m) => m.id === selectedModuleId) ?? modules[0],
    [modules, selectedModuleId]
  );
  const sliderRowRef = useRef<HTMLDivElement | null>(null);
  const scrollToSuitesRow = () => {
    if (!sliderRowRef.current) return;
    sliderRowRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <section id="modules" className="section" aria-labelledby="modules-title">
      <div className="container-wide space-y-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="modules-title" className="text-4xl font-bold">
              {t.title}
            </h2>
            <p className="mt-5 text-slate-600 dark:text-slate-200">{t.subtitle}</p>
          </div>
        </div>
        <div className="space-y-6">
          <div
            ref={sliderRowRef}
            className="flex gap-4 overflow-x-auto overflow-y-visible py-2 no-scrollbar scroll-mt-24"
          >
            {modules.map((module) => (
              <button
                key={module.id}
                onClick={() => {
                  onSelectModule(module.id);
                  scrollToSuitesRow();
                }}
                className={classNames(
                  "relative flex min-w-[240px] flex-1 flex-col items-start gap-2 rounded-2xl border bg-[color:var(--color-bg-card)] p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:z-10",
                  selectedModuleId === module.id ? "border-transparent shadow-soft" : "border-[var(--color-border)]"
                )}
                style={{
                  borderColor: selectedModuleId === module.id ? module.color : "var(--color-border)",
                  boxShadow: selectedModuleId === module.id ? `0 10px 30px -12px ${module.color}66` : undefined,
                }}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-xl text-white"
                    style={{ background: module.color }}
                  >
                    <module.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase text-slate-500">{module.category}</p>
                    <p className="text-base font-semibold">{module.label}</p>
                  </div>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-200">{module.description}</p>
              </button>
            ))}
          </div>
          <div className="rounded-3xl border border-[var(--color-border)] bg-[color:var(--color-bg-card)] p-6 shadow-soft flex flex-col gap-4 max-h-[62vh] min-h-[50vh] overflow-hidden">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-2xl text-white"
                  style={{ background: selected.color }}
                >
                  <selected.icon className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-sm uppercase text-slate-500">{selected.category}</p>
                  <h3 className="text-2xl font-semibold">{selected.label}</h3>
                </div>
              </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-[var(--color-border)] px-3 py-1 text-xs font-semibold">
                  {t.submoduleCountLabel.replace("{count}", String(selected.submodules.length))}
                </span>
            </div>
            <p className="mt-3 text-slate-600 dark:text-slate-200">{selected.description}</p>
            <h4 className="mt-6 text-sm font-semibold uppercase tracking-wide text-slate-500">{t.subTitle}</h4>
            <div className="mt-2 grid flex-1 min-h-0 gap-4 overflow-y-auto pr-2 sm:grid-cols-2 lg:grid-cols-3">
              {selected.submodules.map((sub) => (
                <div
                  key={sub.name}
                  className="flex flex-col gap-1 rounded-2xl border border-[var(--color-border)] bg-[color:var(--color-bg-card)] p-4"
                >
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: selected.color }}></span>
                    <p className="font-semibold">{sub.name}</p>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-200">{sub.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyFlowOpsSection({ language }: { language: Language }) {
  const t = translations[language].why;
  return (
    <section className="section bg-[color:var(--color-bg-card)]/60" aria-labelledby="why-title">
      <div className="container space-y-8">
        <h2 id="why-title" className="text-4xl font-bold">
          {t.title}
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {t.bullets.map((item) => (
            <div
              key={item}
              className="flex gap-3 rounded-2xl border border-[var(--color-border)] bg-[color:var(--color-bg-card)] p-4"
            >
              <span className="mt-1 inline-flex h-2 w-2 shrink-0 rounded-full bg-blue-500"></span>
              <p className="text-sm text-slate-700 dark:text-slate-200">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


function ImplementationStepsSection({ language }: { language: Language }) {
  const t = translations[language].implementation;
  const common = translations[language].common;
  const steps = t.steps;
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const [typedTitle, setTypedTitle] = useState("");
  const typingTimeouts = useRef<number[]>([]);
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const renderStepTitle = (title: string) => {
    const longTitle = steps[2]?.title ?? "";
    if (!longTitle || title !== longTitle || !longTitle.includes(" & ")) {
      return title;
    }
    const [firstPart, secondPart] = longTitle.split(" & ");
    return (
      <>
        {firstPart}
        <span className="md:hidden lg:inline"> &amp; {secondPart}</span>
      </>
    );
  };

  const handleSliderScroll = () => {
    if (!sliderRef.current) return;
    const width = sliderRef.current.clientWidth;
    if (!width) return;
    const nextIndex = Math.round(sliderRef.current.scrollLeft / width);
    setActiveIndex(Math.max(0, Math.min(steps.length - 1, nextIndex)));
  };

  const scrollToStep = (index: number) => {
    if (!sliderRef.current) return;
    const width = sliderRef.current.clientWidth;
    sliderRef.current.scrollTo({ left: width * index, behavior: "smooth" });
    setActiveIndex(index);
  };

  useEffect(() => {
    typingTimeouts.current.forEach((id) => window.clearTimeout(id));
    typingTimeouts.current = [];

    if (hoveredStep === null) {
      setTypedTitle("");
      return;
    }

    const fullTitle = `${steps[hoveredStep]?.title ?? ""}`;
    let index = 0;
    const typeNext = () => {
      index += 1;
      setTypedTitle(fullTitle.slice(0, index));
      if (index < fullTitle.length) {
        typingTimeouts.current.push(window.setTimeout(typeNext, 28));
      }
    };
    typingTimeouts.current.push(window.setTimeout(typeNext, 60));

    return () => {
      typingTimeouts.current.forEach((id) => window.clearTimeout(id));
      typingTimeouts.current = [];
    };
  }, [hoveredStep]);

  return (
    <section id="implementation" className="section" aria-labelledby="steps-title">
      <div className="container space-y-12">
        <Reveal>
          <div className="max-w-3xl space-y-4">
            <h2 id="steps-title" className="text-4xl font-bold">
              {t.title}
            </h2>
            <p className="text-slate-600 dark:text-slate-200">{t.intro}</p>
            <p className="text-slate-600 dark:text-slate-200 hidden sm:block">{t.supporting}</p>
          </div>
        </Reveal>
        <Reveal>
          <div className="hidden lg:block">
            <div className="group/timeline relative">
              <div className="absolute left-0 right-0 top-[52px] h-0.5 bg-slate-200 dark:bg-white/10" />
              <div className="grid grid-cols-4 gap-6">
                {steps.map((step, index) => {
                  return (
                  <div
                    key={step.title}
                    className="group/step relative flex flex-col items-center text-center"
                    onMouseEnter={() => setHoveredStep(index)}
                    onMouseLeave={() => setHoveredStep(null)}
                    onFocus={() => setHoveredStep(index)}
                    onBlur={() => setHoveredStep(null)}
                  >
                    <span className="text-base font-semibold text-slate-700 dark:text-slate-200">
                      {index + 1}. {renderStepTitle(step.title)}
                    </span>
                      <div
                        className={`mt-4 h-8 w-8 rounded-full border border-white shadow-sm ${IMPLEMENTATION_STEP_COLORS[index]}`}
                        aria-hidden="true"
                      />
                    <div
                      className={[
                        "pointer-events-none mt-4 w-64 max-w-[90%] rounded-2xl border border-[var(--color-border)] bg-gradient-to-br from-white to-slate-50 p-4 text-left text-sm text-slate-600 shadow-soft transition-all duration-300 dark:from-slate-900 dark:to-slate-950 dark:text-slate-200",
                        "opacity-0 group-hover/step:opacity-100 group-hover/step:translate-y-1",
                      ].join(" ")}
                    >
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-100">
                        {renderStepTitle(hoveredStep === index ? typedTitle || step.title : step.title)}
                        {hoveredStep === index && (
                          <span className="ml-1 inline-block h-3 w-0.5 animate-pulse bg-slate-400 align-middle" />
                        )}
                      </p>
                      <div className={`mt-2 h-1.5 w-16 rounded-full ${IMPLEMENTATION_STEP_COLORS[index]}`} />
                      <p className="mt-3">{step.body}</p>
                    </div>
                  </div>
                );
                })}
              </div>
            </div>
          </div>
        </Reveal>
        <div className="space-y-4 lg:hidden">
          <div
            ref={sliderRef}
            onScroll={handleSliderScroll}
            className="flex items-stretch gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar -mx-4 px-4"
          >
            {steps.map((step, index) => (
              <div key={step.title} className="flex min-w-full snap-start">
                <div className="h-full w-full rounded-2xl border border-[var(--color-border)] bg-[color:var(--color-bg-card)] p-5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className={`h-4 w-4 rounded-full ${IMPLEMENTATION_STEP_COLORS[index]}`} aria-hidden="true" />
                    <h3 className="text-[1.2rem] font-semibold sm:text-sm">
                      {index + 1}. {renderStepTitle(step.title)}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-200">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-2">
            {steps.map((step, index) => (
              <button
                key={step.title}
                type="button"
                onClick={() => scrollToStep(index)}
                className={classNames(
                  "h-3 w-3 rounded-full transition",
                  index === activeIndex ? "bg-slate-900" : "bg-slate-300"
                )}
                aria-label={`${common.goToStep} ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PricingSection({ language }: { language: Language }) {
  const t = translations[language].pricing;
  const titleParts = t.title.split(". ");
  return (
    <section id="pricing" className="section bg-[color:var(--color-bg-card)]/60" aria-labelledby="pricing-title">
      <div className="container grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <Reveal>
          <div className="space-y-8">
            <h2 id="pricing-title" className="text-4xl font-bold">
              {titleParts.length > 1 ? (
                <>
                  <span className="block sm:inline">{titleParts[0]}.</span>{" "}
                  <span className="block sm:inline">{titleParts.slice(1).join(". ")}</span>
                </>
              ) : (
                t.title
              )}
            </h2>
            <div className="space-y-3 text-slate-600 dark:text-slate-200">
              <p>{t.detailsIntro}</p>
              <ul className="space-y-2 text-base text-slate-600 dark:text-slate-200">
                {t.detailsItems.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-green-500/10 text-xs font-semibold text-green-600">
                      {"\u2713"}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p>{t.detailsOutro}</p>
            </div>
          </div>
        </Reveal>
        <Reveal delayMs={120}>
          <div
            id="cta"
            className="rounded-3xl bg-gradient-to-br from-[#10b981] to-[#059669] p-6 text-white shadow-2xl"
          >
            <p className="text-sm uppercase tracking-wide text-white/80">{t.ctaEyebrow}</p>
            <h3 className="mt-2 text-2xl font-bold">{t.ctaHeading}</h3>
            <p className="mt-2 text-white/80">{t.sub}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <DemoRequestModal
                language={language}
                triggerLabel={t.cta}
                triggerClassName="group relative inline-flex items-center justify-center rounded-full bg-white px-[1.3rem] py-[0.7rem] text-[1.1rem] font-semibold text-black shadow-soft transition-colors duration-300 hover:bg-[#10b981] hover:text-white sm:px-4 sm:py-2 sm:text-sm"
              />
                <a
                  href="#modules"
                  className="inline-flex items-center gap-2 rounded-full border border-white/60 px-[1.3rem] py-[0.7rem] text-[1.1rem] font-semibold text-white transition hover:border-emerald-500 sm:px-4 sm:py-2 sm:text-sm"
                >
                  {translations[language].hero.secondaryCta}
                </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FAQSection({
  language,
  openIndex,
  onToggle,
}: {
  language: Language;
  openIndex: number | null;
  onToggle: (index: number) => void;
}) {
  const t = translations[language].faq;
  return (
    <section id="faq" className="section bg-[color:var(--color-bg-card)]/60" aria-labelledby="faq-title">
      <div className="container space-y-10">
        <Reveal>
          <h2 id="faq-title" className="text-4xl font-bold">
            {t.title}
          </h2>
        </Reveal>
        <div className="space-y-3">
          {t.items.map((item, index) => {
            const open = openIndex === index;
            return (
              <Reveal key={item.q} delayMs={index * 60}>
                <button
                  type="button"
                  className={classNames(
                    "w-full rounded-2xl border border-[var(--color-border)] p-4 text-left transition-colors hover:bg-purple-50/70",
                    open ? "bg-purple-100/80" : "bg-[color:var(--color-bg-card)]"
                  )}
                  onClick={() => onToggle(open ? -1 : index)}
                  aria-expanded={open}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[1.2rem] font-semibold leading-[1.65] sm:text-sm sm:leading-normal">{item.q}</span>
                    <span className="text-xl font-bold text-purple-700">{open ? "-" : "+"}</span>
                  </div>
                  <div
                    className={[
                      "overflow-hidden transition-all duration-300",
                      open ? "max-h-40 opacity-100" : "max-h-0 opacity-0",
                    ].join(" ")}
                  >
                    <p className="mt-3 text-base text-slate-700 dark:text-slate-200 sm:text-sm">{item.a}</p>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FooterSection({ language }: { language: Language }) {
  const t = translations[language].footer;
  return (
    <footer className="border-t border-[var(--color-border)] bg-[color:var(--color-bg-card)] py-10">
      <Reveal>
        <div className="container flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <a
              href="#"
              onClick={(event) => {
                event.preventDefault();
                if (window.location.hash.startsWith("#/")) {
                  window.location.hash = "";
                }
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex"
            >
              <img src="/logo-light.svg" alt={translations[language].nav.logoAlt} className="h-7 w-auto" />
            </a>
            <p className="text-sm text-slate-600 dark:text-slate-300">{t.tagline}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-200">
            {t.links.map((link) => {
              const href = link.toLowerCase().includes("privacy") ? "#/privacy" : "#";
              return (
                <a key={link} href={href} className="hover:text-blue-600">
                  {link}
                </a>
              );
            })}
          </div>
          <div className="flex items-center gap-3">
            <DemoRequestModal
              language={language}
              triggerLabel={t.cta}
              triggerClassName="group relative inline-flex items-center justify-center rounded-full bg-black px-[1.3rem] py-[0.7rem] text-[1.1rem] font-semibold text-white shadow-soft transition-colors duration-300 hover:bg-white hover:text-black dark:bg-white dark:text-black sm:px-4 sm:py-2 sm:text-sm"
            />
          </div>
        </div>
      </Reveal>
      <Reveal delayMs={120}>
          <div className="container mt-6 text-xs text-slate-500">
            {t.copyright.replace("{year}", String(new Date().getFullYear()))}
          </div>
      </Reveal>
    </footer>
  );
}

export default function FlowOpsLandingPage() {
  const [language, setLanguage] = useState<Language>("nl");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeModuleId, setActiveModuleId] = useState<string | null>(null);
  const [activePage, setActivePage] = useState<"home" | "modules" | "privacy" | "accountants">("home");
  const [activeSubmodule, setActiveSubmodule] = useState<string | null>(null);
  const [displayedSubmodule, setDisplayedSubmodule] = useState<string | null>(null);
  const [isSubmoduleFading, setIsSubmoduleFading] = useState(false);
  const submoduleSliderRef = useRef<HTMLDivElement | null>(null);
  const [submoduleIndex, setSubmoduleIndex] = useState(0);
  const submoduleCardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [submoduleCardHeight, setSubmoduleCardHeight] = useState<number | null>(null);
  const submoduleTextRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [submoduleTextHeight, setSubmoduleTextHeight] = useState<number | null>(null);
  const accountantsSliderRef = useRef<HTMLDivElement | null>(null);
  const [accountantsIndex, setAccountantsIndex] = useState(0);
  const copy = translations[language];
  const modulePage = copy.modulePage;
  const accountants = copy.accountants;
  const common = copy.common;
  const privacy = copy.privacy;
  const accountantCardStyles = [
    { colorClass: "bg-gradient-to-r from-[#3b82f6] to-[#2563eb]", hoverBg: "rgba(59, 130, 246, 0.08)" },
    { colorClass: "bg-gradient-to-r from-[#10b981] to-[#059669]", hoverBg: "rgba(16, 185, 129, 0.08)" },
    { colorClass: "bg-gradient-to-r from-[#f97316] to-[#ea580c]", hoverBg: "rgba(249, 115, 22, 0.08)" },
    { colorClass: "bg-gradient-to-r from-[#ef4444] to-[#dc2626]", hoverBg: "rgba(239, 68, 68, 0.08)" },
  ];
  const accountantCards = accountants.cards.map((card, index) => ({ ...card, ...accountantCardStyles[index] }));

  useEffect(() => {
    const storedLanguage = (localStorage.getItem("flowops-language") as Language | null) ?? "nl";
    setLanguage(storedLanguage);
  }, []);

  useEffect(() => {
    localStorage.setItem("flowops-language", language);
  }, [language]);

  useEffect(() => {
    const readRoute = () => {
      const hash = window.location.hash || "";
      if (hash.startsWith("#/modules/")) {
        const id = hash.replace("#/modules/", "").trim();
        setActiveModuleId(id || null);
        setActivePage("modules");
        return;
      }
      if (hash.startsWith("#/privacy")) {
        setActiveModuleId(null);
        setActivePage("privacy");
        return;
      }
      if (hash.startsWith("#/accountantskantoren")) {
        setActiveModuleId(null);
        setActivePage("accountants");
        return;
      }
      setActiveModuleId(null);
      setActivePage("home");
    };

    readRoute();
    window.addEventListener("hashchange", readRoute);
    return () => window.removeEventListener("hashchange", readRoute);
  }, []);


  useEffect(() => {
    if (activeModuleId) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    const hash = window.location.hash || "";
    const anchorId = hash.startsWith("#") && !hash.startsWith("#/") ? hash.slice(1) : "";
    if (!anchorId) return;
    const el = document.getElementById(anchorId);
    if (el) {
      requestAnimationFrame(() => el.scrollIntoView({ behavior: "smooth" }));
    }
  }, [activeModuleId]);

  const modulesData = getModulesData(language);
  const activeModule = activeModuleId ? modulesData.find((m) => m.id === activeModuleId) ?? null : null;
  const submoduleTotal = activeModule?.submodules.length ?? 0;
  const ActiveModuleIcon = activeModule ? MODULE_ICONS[activeModule.iconKey] ?? Squares2X2Icon : null;
  const activeModuleImage = activeModule ? MODULE_HERO_IMAGES[activeModule.id] ?? "/hero-dashboard.png" : "";
  const activeModuleTextColor = activeModule ? MODULE_TEXT_COLORS[activeModule.iconKey] ?? "text-slate-700" : "";
  const activeModuleLightBg = activeModule ? MODULE_LIGHT_BG[activeModule.iconKey] ?? "bg-slate-50" : "";
  const activeModuleMidBg = activeModule ? MODULE_MID_BG[activeModule.iconKey] ?? "bg-slate-100" : "";
  const activeModuleDarkBg = activeModule ? MODULE_DARK_BG[activeModule.iconKey] ?? "bg-slate-800" : "";
  const activeModuleScrollColor = "#e5e7eb";
  const modulePricingLine = modulePage.pricingLineTemplate.replace("{module}", activeModule?.name ?? "");
  const submoduleDescriptions = getSubmoduleDescriptions(language);
  useEffect(() => {
    if (!activeModule) {
      setActiveSubmodule(null);
      setDisplayedSubmodule(null);
      setIsSubmoduleFading(false);
      return;
    }
    const firstSubmodule = activeModule?.submodules[0] ?? null;
    setActiveSubmodule(firstSubmodule);
    setDisplayedSubmodule(firstSubmodule);
    setIsSubmoduleFading(false);
  }, [activeModule?.id]);

  useEffect(() => {
    if (!activeSubmodule || activeSubmodule === displayedSubmodule) {
      setIsSubmoduleFading(false);
      return;
    }
    setIsSubmoduleFading(true);
    const timeout = window.setTimeout(() => {
      setDisplayedSubmodule(activeSubmodule);
      setIsSubmoduleFading(false);
    }, 200);
    return () => window.clearTimeout(timeout);
  }, [activeSubmodule, displayedSubmodule]);

  useEffect(() => {
    setSubmoduleIndex(0);
    if (!submoduleSliderRef.current) return;
    submoduleSliderRef.current.scrollTo({ left: 0, behavior: "auto" });
  }, [activeModule?.id]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const measureHeights = () => {
      if (window.innerWidth >= 1024) {
        setSubmoduleCardHeight(null);
        setSubmoduleTextHeight(null);
        return;
      }
      const connectedCards = submoduleCardRefs.current.filter((el) => el && el.isConnected) as HTMLDivElement[];
      const connectedTexts = submoduleTextRefs.current.filter((el) => el && el.isConnected) as HTMLDivElement[];
      const heights = connectedCards.map((el) => el.offsetHeight);
      const maxHeight = heights.length ? Math.max(...heights) : 0;
      setSubmoduleCardHeight(maxHeight > 0 ? maxHeight : null);
      const textHeights = connectedTexts.map((el) => el.offsetHeight);
      const maxTextHeight = textHeights.length ? Math.max(...textHeights) : 0;
      setSubmoduleTextHeight(maxTextHeight > 0 ? maxTextHeight : null);
    };
    measureHeights();
    window.addEventListener("resize", measureHeights);
    return () => window.removeEventListener("resize", measureHeights);
  }, [activeModule?.id]);

  useEffect(() => {
    submoduleCardRefs.current = [];
    submoduleTextRefs.current = [];
    setSubmoduleCardHeight(null);
    setSubmoduleTextHeight(null);
    if (typeof window === "undefined") return;
    window.requestAnimationFrame(() => {
      const connectedCards = submoduleCardRefs.current.filter((el) => el && el.isConnected) as HTMLDivElement[];
      const connectedTexts = submoduleTextRefs.current.filter((el) => el && el.isConnected) as HTMLDivElement[];
      const heights = connectedCards.map((el) => el.offsetHeight);
      const textHeights = connectedTexts.map((el) => el.offsetHeight);
      const maxHeight = heights.length ? Math.max(...heights) : 0;
      const maxTextHeight = textHeights.length ? Math.max(...textHeights) : 0;
      if (maxHeight > 0) setSubmoduleCardHeight(maxHeight);
      if (maxTextHeight > 0) setSubmoduleTextHeight(maxTextHeight);
    });
  }, [activeModule?.id]);

  const handleSubmoduleScroll = () => {
    if (!submoduleSliderRef.current) return;
    const width = submoduleSliderRef.current.clientWidth;
    if (!width) return;
    const nextIndex = Math.round(submoduleSliderRef.current.scrollLeft / width);
    setSubmoduleIndex(Math.max(0, Math.min((activeModule?.submodules.length ?? 1) - 1, nextIndex)));
  };

  const scrollToSubmodule = (index: number) => {
    if (!submoduleSliderRef.current) return;
    const width = submoduleSliderRef.current.clientWidth;
    submoduleSliderRef.current.scrollTo({ left: width * index, behavior: "smooth" });
    setSubmoduleIndex(index);
  };

  const handleAccountantsScroll = () => {
    if (!accountantsSliderRef.current) return;
    const width = accountantsSliderRef.current.clientWidth;
    if (!width) return;
    const nextIndex = Math.round(accountantsSliderRef.current.scrollLeft / width);
    setAccountantsIndex(Math.max(0, Math.min(accountantCards.length - 1, nextIndex)));
  };

  const scrollToAccountantCard = (index: number) => {
    if (!accountantsSliderRef.current) return;
    const width = accountantsSliderRef.current.clientWidth;
    accountantsSliderRef.current.scrollTo({ left: width * index, behavior: "smooth" });
    setAccountantsIndex(index);
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "var(--color-bg)", color: "var(--color-text)" }}
    >
      <Header
        language={language}
        onLanguageChange={setLanguage}
        moduleLinks={modulesData.map((module) => ({ id: module.id, name: module.name }))}
      />
      {activePage === "privacy" ? (
          <main className="section flex-1">
            <div className="container max-w-3xl space-y-10">
              <div className="space-y-4">
                <h1 className="text-4xl font-bold sm:text-5xl">{privacy.title}</h1>
              </div>

              <div className="space-y-8 text-sm text-slate-700">
                {privacy.sections.map((section) => (
                  <section key={section.title} className="space-y-3">
                    <h2 className="text-lg font-semibold">{section.title}</h2>
                    {section.paragraphs?.map((paragraph: string) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    {"list" in section && section.list && (
                      <ul className="space-y-2 pl-5">
                        {section.list.map((item: string) => (
                          <li key={item} className="list-disc">
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                    {"tail" in section &&
                      section.tail?.map((paragraph: string) => (
                      <p key={paragraph}>{paragraph}</p>
                      ))}
                  </section>
                ))}
              </div>
            </div>
          </main>
        ) : activePage === "accountants" ? (

        <main className="flex-1">
          <div className="space-y-2">
            <section className="section">
                <div className="container grid gap-12 lg:grid-cols-2 lg:items-center">
                  <div className="flex min-w-0 flex-col gap-6">
                    <div className="space-y-6">
                      <h1 className="text-5xl font-bold sm:text-5xl">
                        {accountants.heroTitleLines[0]}
                        <span className="block">{accountants.heroTitleLines[1]}</span>
                      </h1>
                      <p className="text-base text-slate-600">{accountants.heroBody}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-4">
                      <DemoRequestModal
                        language={language}
                        triggerLabel={accountants.ctaPrimary}
                        triggerClassName="group relative inline-flex items-center justify-center rounded-full bg-black px-[1.5rem] py-[0.9rem] text-[1.15rem] font-semibold text-white shadow-soft transition-colors duration-300 hover:bg-white hover:text-black sm:px-5 sm:py-3 sm:text-sm"
                      />
                    <a
                      href="/#modules"
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] px-[1.5rem] py-[0.9rem] text-[1.15rem] font-semibold transition hover:border-slate-900 sm:px-5 sm:py-3 sm:text-sm"
                    >
                      {accountants.ctaSecondary}
                    </a>
                  </div>
                </div>
                  <div className="relative min-w-0 overflow-hidden">
                  <div className="absolute -left-6 -top-8 h-32 w-32 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 blur-3xl opacity-30"></div>
                    <LightboxImage
                      src="/sectoren/accountants-hero.png"
                      alt={accountants.heroImageAlt}
                      className="h-72 w-full rounded-2xl object-cover transition-transform duration-300 hover:scale-[1.03] sm:h-80 lg:h-[360px]"
                    />
                </div>
              </div>
            </section>

            <section className="section">
              <div className="container space-y-10">
                <div className="max-w-3xl space-y-3">
                  <h2 className="text-4xl font-bold">{accountants.whyTitle}</h2>
                </div>
                <div className="md:hidden space-y-4">
                  <div
                    ref={accountantsSliderRef}
                    onScroll={handleAccountantsScroll}
                    className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar -mx-4 px-4"
                  >
                    {accountantCards.map((card) => (
                      <div key={card.title} className="min-w-full snap-start">
                        <div
                          className="rounded-2xl border border-[var(--color-border)] bg-[color:var(--color-bg-card)] p-5 shadow-sm h-full"
                          style={{ "--card-hover": card.hoverBg } as React.CSSProperties}
                        >
                          <h3 className="text-lg font-semibold">{card.title}</h3>
                          <div className={`mt-2 h-1.5 w-16 rounded-full ${card.colorClass}`} />
                          <p className="mt-3 text-sm text-slate-600">{card.body}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    {accountantCards.map((card, index) => (
                      <button
                        key={card.title}
                        type="button"
                        onClick={() => scrollToAccountantCard(index)}
                        className={classNames(
                          "h-3 w-3 rounded-full transition",
                          index === accountantsIndex ? "bg-slate-900" : "bg-slate-300"
                        )}
                        aria-label={`${common.goToCard} ${index + 1}`}
                      />
                    ))}
                  </div>
                </div>
                <div className="hidden md:grid gap-5 md:grid-cols-2 items-stretch">
                  {accountantCards.map((card) => (
                    <div
                      key={card.title}
                      className="rounded-2xl border border-[var(--color-border)] bg-[color:var(--color-bg-card)] p-5 shadow-sm h-full transition-colors hover:bg-[var(--card-hover)]"
                      style={{ "--card-hover": card.hoverBg } as React.CSSProperties}
                    >
                        <h3 className="text-lg font-semibold">{card.title}</h3>
                        <div className={`mt-2 h-1.5 w-16 rounded-full ${card.colorClass}`} />
                        <p className="mt-3 text-sm text-slate-600">{card.body}</p>
                      </div>
                    ))}
                  </div>
              </div>
            </section>

              <ModulesSection
                language={language}
                title={accountants.modulesTitle}
                subtitle={accountants.modulesSubtitle}
              />
          </div>
        </main>
      ) : activeModule ? (
        <main className="section flex-1">
            <div className="space-y-10 sm:space-y-16">
            <div className="container grid gap-12 lg:grid-cols-2 lg:items-center">
              <div className="flex flex-col gap-6">
                <div className="space-y-5">
                    <div
                      className={classNames(
                        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-[15px] font-semibold sm:text-xs",
                        activeModule.colorClass,
                        activeModuleTextColor
                      )}
                    >
                    {ActiveModuleIcon && <ActiveModuleIcon className="h-4 w-4" />}
                    {activeModule.name}
                  </div>
                  <h1 className="text-5xl font-bold sm:text-5xl">
                    {modulePage.heroTitleTemplate.replace("{module}", activeModule.name)}
                  </h1>
                  <p className="text-lg text-slate-600 dark:text-slate-200">
                    {activeModule?.description ?? modulePage.submoduleFallback}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                    <DemoRequestModal
                      language={language}
                      triggerLabel={modulePage.heroCtaPrimary}
                      triggerClassName="group relative inline-flex items-center justify-center rounded-full bg-black px-[1.5rem] py-[0.9rem] text-[1.15rem] font-semibold text-white shadow-soft transition-colors duration-300 hover:bg-white hover:text-black sm:px-5 sm:py-3 sm:text-sm"
                    />
                    <a
                      href="/#modules"
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] px-[1.5rem] py-[0.9rem] text-[1.15rem] font-semibold transition hover:border-slate-900 sm:px-5 sm:py-3 sm:text-sm"
                    >
                      {modulePage.heroCtaSecondary}
                    </a>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -left-6 -top-8 h-32 w-32 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 blur-3xl opacity-30"></div>
                <LightboxImage
                  src={activeModuleImage}
                  alt={modulePage.heroImageAltTemplate.replace("{module}", activeModule.name)}
                  className="h-72 w-full rounded-2xl object-cover transition-transform duration-300 hover:scale-[1.03] sm:h-80 lg:h-[360px]"
                />
              </div>
            </div>
            <section className="section pt-0">
              <div className="container space-y-6">
                <div className="max-w-3xl space-y-3">
                  <h2 className="text-4xl font-bold sm:text-3xl">{modulePage.submodulesTitle}</h2>
                  <p className="text-base text-slate-600 dark:text-slate-200">
                    {modulePage.submodulesIntro}
                  </p>
                </div>
                <div className="space-y-4 lg:hidden">
                  <div
                    ref={submoduleSliderRef}
                    onScroll={handleSubmoduleScroll}
                    className="flex items-stretch gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar -mx-4 px-4"
                  >
                    {activeModule.submodules.map((submodule, index) => (
                      <div key={submodule} className="flex min-w-full snap-start">
                        <div
                          ref={(el) => {
                            submoduleCardRefs.current[index] = el;
                          }}
                          className="flex h-full w-full flex-col rounded-3xl border-2 border-[var(--color-border)] bg-[color:var(--color-bg-card)] p-5"
                          style={submoduleCardHeight ? { minHeight: `${submoduleCardHeight}px` } : undefined}
                        >
                          <div
                            ref={(el) => {
                              submoduleTextRefs.current[index] = el;
                            }}
                            className="space-y-3"
                            style={submoduleTextHeight ? { minHeight: `${submoduleTextHeight}px` } : undefined}
                          >
                              <div
                                className={classNames(
                                  "inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold uppercase tracking-wide sm:text-xs",
                                  activeModule.colorClass,
                                  activeModuleTextColor
                                )}
                              >
                              {submodule}
                            </div>
                            <p className="text-sm text-slate-600 dark:text-slate-200">
                              {submoduleDescriptions[activeModule.id]?.[submodule] || modulePage.submoduleFallback}
                            </p>
                          </div>
                          <div className="mt-8 mt-auto">
                            <LightboxImage
                              src={activeModuleImage}
                              alt={modulePage.submoduleImageAltTemplate.replace("{submodule}", submodule)}
                              className="h-64 w-full rounded-2xl object-cover"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="text-center text-sm font-semibold text-slate-500">
                    {submoduleTotal > 0 ? `${submoduleIndex + 1} / ${submoduleTotal}` : ""}
                  </div>
                </div>
                <div className="hidden lg:grid gap-8 lg:grid-cols-[260px_1fr] lg:items-stretch">
                  <div className="rounded-2xl border border-[var(--color-border)] bg-[color:var(--color-bg-card)] p-3 shadow-soft lg:h-[520px]">
                      <div
                        className={classNames(
                          "mb-3 rounded-xl px-3 py-2 text-xs font-semibold uppercase tracking-wide",
                          activeModule.colorClass,
                          activeModuleTextColor
                        )}
                      >
                        {modulePage.submodulesLabel}
                      </div>
                    <div
                      className="module-scrollbar space-y-1 overflow-y-auto pr-1 lg:h-[calc(100%-48px)]"
                      style={{ "--scrollbar-thumb": activeModuleScrollColor } as React.CSSProperties}
                    >
                      {activeModule.submodules.map((submodule) => (
                        <button
                          key={submodule}
                          type="button"
                          onClick={() => setActiveSubmodule(submodule)}
                          className={classNames(
                            "flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-semibold transition",
                            activeSubmodule === submodule
                              ? classNames(activeModuleLightBg, activeModuleTextColor)
                              : "text-slate-700 hover:bg-slate-50"
                          )}
                        >
                          <span>{submodule}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div
                    className={classNames(
                      "rounded-3xl border border-[var(--color-border)] bg-[color:var(--color-bg-card)] p-6 shadow-soft transition-opacity duration-200 lg:h-[520px]",
                      isSubmoduleFading ? "opacity-0" : "opacity-100"
                    )}
                  >
                    <div className="space-y-4">
                      <h2 className="text-2xl font-semibold">{displayedSubmodule}</h2>
                      <p className="text-sm text-slate-600 dark:text-slate-200">
                        {(activeModule &&
                          displayedSubmodule &&
                          submoduleDescriptions[activeModule.id]?.[displayedSubmodule]) ||
                          modulePage.submoduleFallback}
                      </p>
                    </div>
                    <div className="mt-6">
                      <LightboxImage
                        src={activeModuleImage}
                        alt={
                          displayedSubmodule
                            ? modulePage.submoduleImageAltTemplate.replace("{submodule}", displayedSubmodule)
                            : modulePage.submoduleFallback
                        }
                        className="h-72 w-full rounded-2xl object-cover sm:h-80"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section className="section pt-0" aria-labelledby="module-pricing-title">
              <div className="container grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                <div className="space-y-6">
                    <h2 id="module-pricing-title" className="text-4xl font-bold sm:text-3xl">
                      {modulePage.pricingTitle}
                    </h2>
                    <p className="text-base text-slate-600 dark:text-slate-200">{modulePage.pricingIntro}</p>
                    <ul className="space-y-3 text-base text-slate-600 dark:text-slate-200">
                      {[modulePricingLine, modulePage.pricingExtra].map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-green-500/10 text-sm font-semibold text-green-600">
                            ✓
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                </div>
                  <div
                    className={classNames(
                      "rounded-3xl p-6 text-white shadow-2xl",
                      activeModuleDarkBg
                    )}
                  >
                    <p className="text-sm uppercase tracking-wide text-white/80">{modulePage.pricingCardEyebrow}</p>
                    <h3 className="mt-2 text-2xl font-bold">{modulePage.pricingCardTitle}</h3>
                    <p className="mt-2 text-white/80">{modulePage.pricingCardBody}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                      <DemoRequestModal
                        language={language}
                        triggerLabel={modulePage.pricingCardCtaPrimary}
                        triggerClassName="group relative inline-flex items-center justify-center rounded-full bg-white px-[1.3rem] py-[0.7rem] text-[1.1rem] font-semibold text-black shadow-soft transition-colors duration-300 hover:bg-black hover:text-white sm:px-4 sm:py-2 sm:text-sm"
                      />
                      <a
                        href="/#modules"
                        className="inline-flex items-center gap-2 rounded-full border border-white/70 px-[1.3rem] py-[0.7rem] text-[1.1rem] font-semibold text-white transition hover:border-transparent sm:px-4 sm:py-2 sm:text-sm"
                      >
                        {modulePage.pricingCardCtaSecondary}
                      </a>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </main>
      ) : (
        <main className="space-y-2 flex-1">
          <HeroSection language={language} />
            <ProblemSolutionSection language={language} />
            <ModulesSection language={language} />
            <ForWhoSection language={language} />
            <AssistantsSection language={language} />
          <ImplementationStepsSection language={language} />
            <PricingSection language={language} />
          <FAQSection
            language={language}
            openIndex={openFaqIndex}
            onToggle={(i) => setOpenFaqIndex(i >= 0 ? i : null)}
          />
        </main>
      )}
      <FooterSection language={language} />
    </div>
  );
}




