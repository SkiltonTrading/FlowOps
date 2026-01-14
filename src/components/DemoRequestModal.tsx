import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import { Language, translations } from "../content/translations";

type DemoRequestModalProps = {
  language: Language;
  triggerLabel?: string;
  triggerClassName: string;
};

type OrgSize = DemoCopy["orgSizes"][number];

type FormState = {
  name: string;
  email: string;
  company: string;
  orgSize: "" | OrgSize;
  modules: string[];
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

type DemoCopy = (typeof translations)[Language]["demoModal"];

const EMPTY_FORM: FormState = {
  name: "",
  email: "",
  company: "",
  orgSize: "",
  modules: [],
  message: "",
};

function validateForm(values: FormState, demo: DemoCopy): FormErrors {
  const errors: FormErrors = {};
  if (!values.name || values.name.trim().length < 2) errors.name = demo.validation.nameTooShort;
  if (!values.email) {
    errors.email = demo.validation.emailRequired;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = demo.validation.emailInvalid;
  }
  if (!values.company || values.company.trim().length < 2) errors.company = demo.validation.companyTooShort;
  if (!values.orgSize || !demo.orgSizes.includes(values.orgSize)) {
    errors.orgSize = demo.validation.orgSizeRequired;
  }
  if (values.message && values.message.length > 500) errors.message = demo.validation.messageTooLong;
  return errors;
}

function getUtmParams(url: URL) {
  const params = url.searchParams;
  return {
    utmSource: params.get("utm_source") ?? "",
    utmMedium: params.get("utm_medium") ?? "",
    utmCampaign: params.get("utm_campaign") ?? "",
    utmTerm: params.get("utm_term") ?? "",
    utmContent: params.get("utm_content") ?? "",
  };
}

export default function DemoRequestModal({
  language,
  triggerLabel,
  triggerClassName,
}: DemoRequestModalProps) {
  const demo = translations[language].demoModal;
  const defaultTriggerLabel = translations[language].nav.cta;
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const firstInputRef = useRef<HTMLInputElement | null>(null);

  const isValid = useMemo(() => Object.keys(validateForm(form, demo)).length === 0, [form, demo]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => firstInputRef.current?.focus(), 50);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && status !== "loading") {
        event.preventDefault();
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, status]);

  const handleOpen = () => setOpen(true);

  const handleClose = () => {
    setOpen(false);
    setStatus("idle");
    setForm(EMPTY_FORM);
    setErrors({});
    window.setTimeout(() => triggerRef.current?.focus(), 0);
  };

  const toggleModule = (module: string) => {
    setForm((prev) => {
      const exists = prev.modules.includes(module);
      return {
        ...prev,
        modules: exists ? prev.modules.filter((m) => m !== module) : [...prev.modules, module],
      };
    });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors = validateForm(form, demo);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("loading");
    try {
      const url = new URL(window.location.href);
      const utm = getUtmParams(url);
      const response = await fetch("/api/demo-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          pageUrl: url.href,
          ...utm,
        }),
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={handleOpen}
        className={
          triggerClassName ??
          "group relative inline-flex items-center justify-center rounded-full bg-black px-[1.5rem] py-[0.9rem] text-[1.15rem] font-semibold text-white shadow-soft transition-colors duration-300 hover:bg-white hover:text-black dark:bg-white dark:text-black sm:px-5 sm:py-3 sm:text-sm"
        }
      >
        <span className="transition-all duration-300 group-hover:opacity-0 group-hover:scale-95">
          {triggerLabel ?? defaultTriggerLabel}
        </span>
        <span className="absolute inline-flex items-center opacity-0 transition-all duration-300 group-hover:opacity-100">
          <ChevronRightIcon className="h-4 w-4" />
        </span>
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="fixed inset-0 z-50 grid place-items-center px-4 py-10 overscroll-contain">
            <button
              type="button"
              aria-label={demo.closeLabel}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={status === "loading" ? undefined : handleClose}
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="demo-title"
              className="relative w-full max-w-[720px] -translate-y-6 rounded-2xl border border-[var(--color-border)] bg-[color:var(--color-bg-card)] p-6 shadow-2xl max-h-[80vh] overflow-y-auto sm:max-h-none sm:overflow-visible"
            >
              <button
                type="button"
                aria-label={demo.closeLabel}
                onClick={status === "loading" ? undefined : handleClose}
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-2xl text-slate-700 transition hover:text-red-600"
              >
                &times;
              </button>
              {status === "success" ? (
                <div className="space-y-4 text-center">
                  <h2 id="demo-title" className="text-3xl font-bold sm:text-2xl">
                    {demo.successTitle}
                  </h2>
                  <p className="text-base text-slate-600 dark:text-slate-200 sm:text-sm">
                    {demo.successBody}
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="inline-flex items-center justify-center rounded-full bg-black px-[1.3rem] py-[0.7rem] text-[1.1rem] font-semibold text-white sm:px-4 sm:py-2 sm:text-sm"
                  >
                    {demo.successCta}
                  </button>
                </div>
              ) : (
                <form className="space-y-7" onSubmit={handleSubmit}>
                  <div className="space-y-2">
                    <h2 id="demo-title" className="text-3xl font-bold sm:text-2xl">
                      {demo.title}
                    </h2>
                    <p className="text-base text-slate-600 dark:text-slate-200 sm:text-sm">{demo.intro}</p>
                    <div className="h-1.5 w-full rounded-full bg-blue-500" />
                  </div>

                  {status === "error" && (
                    <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-base text-red-700 sm:text-sm">
                      {demo.error}
                    </div>
                  )}

                  <div className="grid gap-6 sm:grid-cols-2">
                    <label className="space-y-2 text-base font-semibold sm:text-sm">
                      {demo.fields.name}
                      <input
                        ref={firstInputRef}
                        type="text"
                        value={form.name}
                        onChange={(event) => setForm({ ...form, name: event.target.value })}
                        className={[
                          "w-full rounded-xl border bg-white px-3 py-2 text-base font-normal text-slate-900 sm:text-sm",
                          errors.name ? "border-red-500 ring-1 ring-red-200" : "border-[var(--color-border)]",
                        ].join(" ")}
                      />
                      {errors.name && <span className="text-sm text-red-600 sm:text-xs">{errors.name}</span>}
                    </label>
                    <label className="space-y-2 text-base font-semibold sm:text-sm">
                      {demo.fields.email}
                      <input
                        type="email"
                        value={form.email}
                        onChange={(event) => setForm({ ...form, email: event.target.value })}
                        className={[
                          "w-full rounded-xl border bg-white px-3 py-2 text-base font-normal text-slate-900 sm:text-sm",
                          errors.email ? "border-red-500 ring-1 ring-red-200" : "border-[var(--color-border)]",
                        ].join(" ")}
                      />
                      {errors.email && <span className="text-sm text-red-600 sm:text-xs">{errors.email}</span>}
                    </label>
                    <label className="space-y-2 text-base font-semibold sm:text-sm">
                      {demo.fields.company}
                      <input
                        type="text"
                        value={form.company}
                        onChange={(event) => setForm({ ...form, company: event.target.value })}
                        className={[
                          "w-full rounded-xl border bg-white px-3 py-2 text-base font-normal text-slate-900 sm:text-sm",
                          errors.company ? "border-red-500 ring-1 ring-red-200" : "border-[var(--color-border)]",
                        ].join(" ")}
                      />
                      {errors.company && <span className="text-sm text-red-600 sm:text-xs">{errors.company}</span>}
                    </label>
                    <label className="space-y-2 text-base font-semibold sm:text-sm">
                      {demo.fields.orgSize}
                      <select
                        value={form.orgSize}
                        onChange={(event) =>
                          setForm({ ...form, orgSize: event.target.value as FormState["orgSize"] })
                        }
                        className={[
                          "w-full rounded-xl border bg-white px-3 py-2 text-base font-normal text-slate-900 sm:text-sm",
                          errors.orgSize ? "border-red-500 ring-1 ring-red-200" : "border-[var(--color-border)]",
                        ].join(" ")}
                      >
                        <option value="">{demo.fields.orgSizePlaceholder}</option>
                        {demo.orgSizes.map((size) => (
                          <option key={size} value={size}>
                            {size} {demo.fields.orgSizeSuffix}
                          </option>
                        ))}
                      </select>
                      {errors.orgSize && <span className="text-sm text-red-600 sm:text-xs">{errors.orgSize}</span>}
                    </label>
                  </div>

                  <div className="space-y-6">
                    <p className="text-base font-semibold sm:text-sm">{demo.fields.modules}</p>
                    <div className="flex flex-wrap gap-2">
                      {demo.moduleOptions.map((module) => {
                        const active = form.modules.includes(module);
                        return (
                          <button
                            key={module}
                            type="button"
                            onClick={() => toggleModule(module)}
                            className={[
                              "rounded-full border px-3 py-1 text-sm font-semibold transition sm:text-xs",
                              active
                                ? "border-blue-500 bg-blue-50 text-blue-700"
                                : "border-[var(--color-border)] bg-white text-slate-600",
                            ].join(" ")}
                          >
                            {module}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="h-4" />
                  <label className="space-y-2 text-base font-semibold sm:text-sm">
                    {demo.fields.message}
                    <textarea
                      value={form.message}
                      onChange={(event) => setForm({ ...form, message: event.target.value })}
                      placeholder={demo.fields.messagePlaceholder}
                      className={[
                        "min-h-[110px] w-full rounded-xl border bg-white px-3 py-2 text-base font-normal text-slate-900 sm:text-sm",
                        errors.message ? "border-red-500 ring-1 ring-red-200" : "border-[var(--color-border)]",
                      ].join(" ")}
                    />
                    {errors.message && <span className="text-sm text-red-600 sm:text-xs">{errors.message}</span>}
                  </label>

                  <p className="text-sm text-slate-500 sm:text-xs">{demo.note}</p>

                  <div className="space-y-2">
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="group relative inline-flex w-full items-center justify-center rounded-full bg-black px-[1.3rem] py-[0.9rem] text-[1.15rem] font-semibold text-white shadow-soft transition-colors duration-300 hover:bg-white hover:text-black disabled:cursor-not-allowed sm:px-4 sm:py-3 sm:text-sm"
                    >
                      {status === "loading" ? (
                        <span className="inline-flex items-center gap-2">
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                          {demo.submitLoading}
                        </span>
                      ) : (
                        <>
                          <span className="transition-all duration-300 group-hover:opacity-0 group-hover:scale-95">
                            {demo.submit}
                          </span>
                          <span className="absolute inline-flex items-center opacity-0 transition-all duration-300 group-hover:opacity-100">
                            <ChevronRightIcon className="h-4 w-4" />
                          </span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="w-full text-base font-semibold text-red-600 transition hover:text-red-700 sm:text-sm"
                      disabled={status === "loading"}
                    >
                      {demo.cancel}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
