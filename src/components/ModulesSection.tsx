import { useEffect, useMemo, useRef, useState } from "react";
import type { ComponentType, SVGProps } from "react";
import {
  BanknotesIcon,
  ChevronRightIcon,
  CodeBracketIcon,
  CubeIcon,
  ShieldCheckIcon,
  Squares2X2Icon,
  TruckIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import { getModulesData } from "../content/modulesData";
import { Language, translations } from "../content/translations";
import Reveal from "./Reveal";

function classNames(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

const ICONS: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  finance: BanknotesIcon,
  hrm: UsersIcon,
  tms: TruckIcon,
  wms: CubeIcon,
  vms: ShieldCheckIcon,
  fms: Squares2X2Icon,
  devmonitor: CodeBracketIcon,
};

const ICON_COLORS: Record<string, string> = {
  finance: "text-blue-800",
  hrm: "text-amber-800",
  tms: "text-cyan-800",
  wms: "text-emerald-800",
  vms: "text-orange-800",
  fms: "text-indigo-800",
  devmonitor: "text-red-800",
};

const ACCENT_BG: Record<string, string> = {
  finance: "bg-gradient-to-b from-blue-100 to-blue-200",
  hrm: "bg-gradient-to-b from-amber-100 to-amber-200",
  tms: "bg-gradient-to-b from-cyan-100 to-cyan-200",
  wms: "bg-gradient-to-b from-emerald-100 to-emerald-200",
  vms: "bg-gradient-to-b from-orange-100 to-orange-200",
  fms: "bg-gradient-to-b from-indigo-100 to-indigo-200",
  devmonitor: "bg-gradient-to-b from-red-100 to-red-200",
};

type ModulesSectionProps = {
  language: Language;
  title?: string;
  subtitle?: string;
};

export default function ModulesSection({ language, title, subtitle }: ModulesSectionProps) {
  const t = translations[language].modules;
  const modulesData = getModulesData(language);
  const [activeId, setActiveId] = useState(modulesData[0]?.id ?? "");
  const [displayedId, setDisplayedId] = useState(activeId);
  const [isFading, setIsFading] = useState(false);
  const detailRef = useRef<HTMLDivElement | null>(null);
  const buttonRowRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const activeModule = useMemo(
    () => modulesData.find((module) => module.id === activeId) ?? modulesData[0],
    [activeId, modulesData]
  );
  const displayedModule = useMemo(
    () => modulesData.find((module) => module.id === displayedId) ?? modulesData[0],
    [displayedId, modulesData]
  );
  const DetailIcon = ICONS[displayedModule?.iconKey] ?? Squares2X2Icon;

  useEffect(() => {
    if (activeId === displayedId) {
      setIsFading(false);
      return;
    }
    setIsFading(true);
    const timeout = window.setTimeout(() => {
      setDisplayedId(activeId);
      setIsFading(false);
    }, 260);
    return () => window.clearTimeout(timeout);
  }, [activeId, displayedId]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.innerWidth >= 640) return;
    const buttonRowEl = buttonRowRef.current;
    if (!buttonRowEl) return;
    window.requestAnimationFrame(() => {
      const rect = buttonRowEl.getBoundingClientRect();
      if (!rect) return;
      const target = window.scrollY + rect.top - 120;
      window.scrollTo({ top: Math.max(target, 0), behavior: "smooth" });
    });
  }, [activeId]);

  if (!activeModule || !displayedModule) {
    return null;
  }

  const moduleHref = `#/modules/${displayedModule.id}`;
  const handleModuleSelect = (moduleId: string) => {
    if (moduleId === activeId) {
      setActiveId("");
      window.setTimeout(() => setActiveId(moduleId), 0);
      return;
    }
    setActiveId(moduleId);
  };
  const scrollToModulesTop = () => {
    if (typeof window === "undefined") return;
    if (window.innerWidth < 1024) return;
    if (!sectionRef.current) return;
    const header = document.querySelector("header");
    const headerOffset = header instanceof HTMLElement ? header.offsetHeight : 0;
    const rect = sectionRef.current.getBoundingClientRect();
    const target = window.scrollY + rect.top - headerOffset;
    window.scrollTo({ top: Math.max(target, 0), behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} id="modules" className="section" aria-labelledby="modules-heading">
      <div className="container space-y-8">
        <Reveal className="max-w-2xl space-y-4">
          <h2 id="modules-heading" className="text-4xl font-bold">
            {title ?? t.title}
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-200">
            {subtitle ?? t.subtitle}
          </p>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[220px_1fr] lg:items-stretch">
          <Reveal delayMs={80} className="lg:h-full min-w-0">
            <div
              ref={buttonRowRef}
              className="flex w-full max-w-full flex-nowrap gap-3 overflow-x-scroll pb-2 soft-scrollbar lg:flex-col lg:overflow-visible lg:pb-0 lg:h-full -mx-4 px-4 sm:mx-0 sm:px-0 snap-x snap-mandatory touch-pan-x overscroll-x-contain"
              style={{ WebkitOverflowScrolling: "touch" }}
            >
              {modulesData.map((module) => {
                const isActive = module.id === activeModule.id;
                const Icon = ICONS[module.iconKey] ?? Squares2X2Icon;
                return (
                  <button
                    key={module.id}
                    type="button"
                    onClick={(event) => {
                      handleModuleSelect(module.id);
                      event.currentTarget.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
                      scrollToModulesTop();
                    }}
                    aria-selected={isActive}
                    className={classNames(
                      "relative flex w-[36vw] max-w-[160px] shrink-0 items-center gap-3 overflow-hidden rounded-2xl px-4 py-6 text-left text-base transition sm:hover:-translate-y-0.5 snap-start sm:w-auto sm:min-w-[180px] sm:px-3 sm:py-2 sm:text-sm sm:max-w-[140px]",
                      module.colorClass,
                      isActive && "shadow-soft ring-1 ring-black/5"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={classNames(
                        "pointer-events-none absolute inset-y-0 left-0 w-2 rounded-full opacity-90",
                        ACCENT_BG[module.iconKey] ?? "bg-slate-200"
                      )}
                    />
                    <span
                      aria-hidden="true"
                      data-icon={module.iconKey}
                      className={classNames(
                        "flex h-8 w-8 items-center justify-center",
                        ICON_COLORS[module.iconKey] ?? "text-slate-700"
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className={classNames("font-semibold", ICON_COLORS[module.iconKey] ?? "text-slate-700")}>
                      {module.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal delayMs={140} className="lg:h-full min-w-0">
            <div
              ref={detailRef}
              className={classNames(
                "rounded-3xl border border-[var(--color-border)] bg-[color:var(--color-bg-card)] p-4 sm:p-6 shadow-soft transition-opacity duration-300 flex flex-col lg:h-full",
                isFading ? "opacity-0" : "opacity-100"
              )}
            >
              <div className="space-y-4">
                <div className={classNames("h-1 w-full rounded-full", displayedModule.colorClass)}></div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={classNames(
                        "flex h-8 w-8 items-center justify-center",
                        ICON_COLORS[displayedModule.iconKey] ?? "text-slate-700"
                      )}
                    >
                      <DetailIcon className="h-5 w-5" />
                    </span>
                    <h3 className="text-xl font-semibold sm:text-2xl">{displayedModule.name}</h3>
                  </div>
                  <p className="text-sm text-slate-600 sm:text-base dark:text-slate-200">{displayedModule.description}</p>
                </div>
              </div>
              <div className="mt-6 grid gap-2 grid-cols-2 md:grid-cols-2 xl:grid-cols-3 flex-1 content-start hidden sm:grid">
                {displayedModule.submodules.slice(0, 9).map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[var(--color-border)] bg-white/70 px-3 py-1 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                  >
                    {item}
                  </span>
                ))}
                {displayedModule.submodules.length > 9 && (
                  <a
                    href={moduleHref}
                    className={classNames(
                      "rounded-full px-3 py-1 text-xs font-semibold text-white transition hover:opacity-90",
                      displayedModule.colorClass
                    )}
                  >
                    +{displayedModule.submodules.length - 9}
                  </a>
                )}
              </div>
              <div className="mt-4">
                <a
                  href={moduleHref}
                  className="group relative inline-flex items-center justify-center rounded-full bg-black px-[1.5rem] py-[0.9rem] text-[1.15rem] font-semibold text-white shadow-soft transition-colors duration-300 hover:bg-white hover:text-black dark:bg-white dark:text-black sm:px-5 sm:py-3 sm:text-sm"
                >
                  <span className="transition-all duration-300 group-hover:opacity-0 group-hover:scale-95">
                    {t.learnMore}
                  </span>
                  <span className="absolute inline-flex items-center opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <ChevronRightIcon className="h-4 w-4" />
                  </span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
