"use client";

import { useMemo, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  Globe,
  Layers,
  Palette,
  Rocket,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/form-fields";
import { ServiceSearchSelect } from "@/components/forms/service-search-select";
import { PhoneCountryInput } from "@/components/forms/phone-country-input";
import {
  buildLeadPayload,
  leadFormSchema,
  type LeadFormValues,
} from "@/lib/lead";
import {
  BUDGET_OPTIONS,
  HEARD_FROM_OPTIONS,
  PROJECT_TRACKS,
  TIMELINE_OPTIONS,
  classifyEmailType,
  getProjectTrack,
  sanitizeUrlInput,
  suggestEmailCorrection,
  type ProjectTrackId,
} from "@/lib/lead-flow";
import { validateEmail, validateNationalNumber } from "@/lib/phone";
import { trackEvent } from "@/lib/analytics";
import { getFirstTouchAttribution } from "@/lib/attribution";

type Props = {
  page?: string;
  submitLabel?: string;
  onSuccess?: () => void;
  compact?: boolean;
  stickySubmit?: boolean;
};

const TRACK_ICON: Record<ProjectTrackId, React.ComponentType<{ className?: string }>> = {
  website: Globe,
  "mvp-saas": Rocket,
  "ai-agent": Bot,
  "mobile-app": Smartphone,
  "brand-seo": Palette,
  "custom-enterprise": Layers,
};

const STEPS = [
  { num: 1, label: "Project" },
  { num: 2, label: "Scope" },
  { num: 3, label: "Contact" },
] as const;

export function LeadForm({
  page,
  submitLabel = "Send brief",
  onSuccess,
  compact = false,
  stickySubmit = false,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");
  const [stepError, setStepError] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      projectType: "",
      budget: "",
      timeline: "",
      projectDetails: {},
      name: "",
      email: "",
      company: "",
      countryCode: "IN",
      phoneNational: "",
      serviceInterest: "",
      heardFrom: "",
      message: "",
      companyWebsite: "",
    },
    mode: "onChange",
  });

  const projectType = watch("projectType");
  const budget = watch("budget");
  const timeline = watch("timeline");
  const projectDetails = watch("projectDetails") || {};
  const emailValue = watch("email") || "";
  const countryCodeValue = watch("countryCode") || "IN";
  const phoneValue = watch("phoneNational") || "";
  const heardFromValue = watch("heardFrom") || "";

  const activeTrack = useMemo(() => getProjectTrack(projectType), [projectType]);

  const emailSuggestion = useMemo(
    () => suggestEmailCorrection(emailValue),
    [emailValue],
  );
  const emailIsValid = useMemo(
    () => emailValue.trim().length > 0 && validateEmail(emailValue) === null,
    [emailValue],
  );
  const emailType = useMemo(
    () => (emailIsValid ? classifyEmailType(emailValue) : null),
    [emailIsValid, emailValue],
  );
  const phoneIsValid = useMemo(
    () =>
      phoneValue.trim().length > 0 &&
      validateNationalNumber(countryCodeValue, phoneValue) === null,
    [countryCodeValue, phoneValue],
  );

  function selectTrack(trackId: ProjectTrackId) {
    const track = getProjectTrack(trackId);
    if (!track) return;
    const isChanging = projectType !== trackId;
    setValue("projectType", trackId, { shouldValidate: true });
    setValue("serviceInterest", track.defaultServiceInterest, {
      shouldValidate: true,
    });
    if (isChanging) {
      setValue("projectDetails", {});
    }
    setStepError(null);
    setStep(2);
  }

  function setSingleDetail(questionId: string, option: string) {
    const next = { ...projectDetails };
    if (next[questionId] === option) delete next[questionId];
    else next[questionId] = option;
    setValue("projectDetails", next);
    setStepError(null);
  }

  function toggleMultiDetail(questionId: string, option: string) {
    const next = { ...projectDetails };
    const current = Array.isArray(next[questionId])
      ? (next[questionId] as string[])
      : [];
    const exists = current.includes(option);
    const updated = exists
      ? current.filter((item) => item !== option)
      : [...current, option];
    if (updated.length > 0) next[questionId] = updated;
    else delete next[questionId];
    setValue("projectDetails", next);
    setStepError(null);
  }

  function setUrlDetail(questionId: string, value: string) {
    const next = { ...projectDetails };
    if (value.trim()) next[questionId] = value;
    else delete next[questionId];
    setValue("projectDetails", next);
  }

  function goFromStep2To3() {
    if (!activeTrack) {
      setStepError("Choose what you are building first.");
      setStep(1);
      return;
    }
    for (const q of activeTrack.questions) {
      if (!q.required) continue;
      const val = projectDetails[q.id];
      const hasVal = Array.isArray(val)
        ? val.length > 0
        : typeof val === "string" && val.trim().length > 0;
      if (!hasVal) {
        setStepError(`Please answer: "${q.label}"`);
        return;
      }
    }
    // Clean URL fields before advancing
    const cleanedDetails: Record<string, string | string[]> = { ...projectDetails };
    for (const q of activeTrack.questions) {
      if (q.type === "url" && typeof cleanedDetails[q.id] === "string") {
        const sanitized = sanitizeUrlInput(cleanedDetails[q.id] as string);
        if (sanitized) cleanedDetails[q.id] = sanitized;
        else delete cleanedDetails[q.id];
      }
    }
    setValue("projectDetails", cleanedDetails);
    setStepError(null);
    setStep(3);
  }

  async function onSubmit(values: LeadFormValues) {
    setServerError(null);
    const attr = getFirstTouchAttribution();
    const payload = buildLeadPayload(
      values,
      page || pathname || "/contact",
      attr,
    );

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => null)) as {
        success?: boolean;
        error?: string;
        message?: string;
        data?: { duplicate?: boolean; score?: number; priority?: string };
      } | null;

      if (!res.ok || data?.success === false) {
        throw new Error(
          data?.message ||
            data?.error ||
            "Something went wrong while sending your brief. Please try again.",
        );
      }

      trackEvent("generate_lead", {
        page: payload.page,
        service_interest: values.serviceInterest || "general",
        project_type: values.projectType || "unspecified",
        budget: values.budget || "unspecified",
        timeline: values.timeline || "unspecified",
        ...(values.heardFrom?.trim()
          ? { heard_from: values.heardFrom.trim() }
          : {}),
        ...(attr.utm_source ? { first_touch_source: attr.utm_source } : {}),
        ...(attr.utm_medium ? { first_touch_medium: attr.utm_medium } : {}),
        ...(attr.utm_campaign ? { first_touch_campaign: attr.utm_campaign } : {}),
        ...(attr.ai_source ? { ai_source: attr.ai_source } : {}),
      });

      reset();
      setStep(1);
      if (onSuccess) {
        onSuccess();
      } else {
        const params = new URLSearchParams();
        if (data?.message) params.set("m", data.message);
        if (data?.data?.duplicate) params.set("dup", "1");
        const qs = params.toString();
        router.push(qs ? `/thank-you?${qs}` : "/thank-you");
      }
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Unable to send right now.",
      );
    }
  }

  const stepHeader = (
    <div className="mb-5">
      <div className="flex items-center gap-2">
        {STEPS.map((s, idx) => {
          const isCurrent = step === s.num;
          const isDone = step > s.num;
          const canJump = s.num < step || (s.num === 2 && Boolean(activeTrack));
          return (
            <div key={s.num} className="flex flex-1 items-center gap-2">
              <button
                type="button"
                disabled={!canJump}
                onClick={() => {
                  if (canJump) {
                    setStepError(null);
                    setStep(s.num);
                  }
                }}
                className={`flex items-center gap-1.5 text-xs font-medium transition-colors ${
                  isCurrent
                    ? "text-ink"
                    : isDone
                      ? "text-accent hover:text-accent-hover"
                      : "text-ink-muted"
                } ${canJump ? "cursor-pointer" : "cursor-default"}`}
              >
                <span
                  className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-semibold transition-colors ${
                    isDone
                      ? "bg-accent text-white"
                      : isCurrent
                        ? "border border-accent bg-accent-soft text-accent"
                        : "border border-border bg-bg-soft text-ink-muted"
                  }`}
                >
                  {isDone ? <Check className="h-3 w-3" /> : s.num}
                </span>
                <span className="hidden sm:inline">{s.label}</span>
              </button>
              {idx < STEPS.length - 1 ? (
                <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-border">
                  <div
                    className={`h-full bg-accent transition-all duration-300 ${
                      step > s.num ? "w-full" : "w-0"
                    }`}
                  />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );

  const summaryChips = [
    activeTrack?.shortLabel,
    budget || null,
    timeline || null,
  ].filter(Boolean) as string[];

  const stepContent = (
    <>
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
        {...register("companyWebsite")}
      />

      {stepHeader}

      <AnimatePresence mode="wait" initial={false}>
        {step === 1 ? (
          <motion.div
            key="step-1"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="space-y-4"
          >
            <div>
              <h3 className="font-display text-base font-semibold text-ink sm:text-lg">
                What are you looking to build?
              </h3>
              <p className="mt-1 text-xs text-ink-secondary sm:text-sm">
                Pick one to unlock tailored questions — takes under 30 seconds.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {PROJECT_TRACKS.map((track) => {
                const Icon = TRACK_ICON[track.id];
                const selected = projectType === track.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => selectTrack(track.id)}
                    className={`group flex items-start gap-3 rounded-xl border p-3.5 text-left transition-all ${
                      selected
                        ? "border-accent bg-accent-soft/60 shadow-sm"
                        : "border-border bg-bg hover:border-ink/30 hover:bg-bg-soft"
                    }`}
                  >
                    <span
                      className={`mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        selected
                          ? "bg-accent text-white"
                          : "bg-bg-soft text-ink-secondary group-hover:bg-accent-soft group-hover:text-accent"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-ink">
                        {track.label}
                      </span>
                      <span className="mt-0.5 block text-xs leading-snug text-ink-muted">
                        {track.description}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : step === 2 && activeTrack ? (
          <motion.div
            key={`step-2-${activeTrack.id}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="space-y-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-accent">
                  <Sparkles className="h-3 w-3" />
                  {activeTrack.label}
                </p>
                <h3 className="mt-0.5 font-display text-base font-semibold text-ink sm:text-lg">
                  Quick scope details
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-xs font-medium text-ink-muted underline-offset-4 hover:text-ink hover:underline"
              >
                Change type
              </button>
            </div>

            {activeTrack.questions.map((q) => {
              const current = projectDetails[q.id];
              return (
                <div key={q.id} className="space-y-2">
                  <Label className="text-xs font-medium text-ink sm:text-sm">
                    {q.label}
                    {q.required ? <span className="ml-0.5 text-accent">*</span> : null}
                  </Label>

                  {q.type === "url" ? (
                    <Input
                      type="url"
                      inputMode="url"
                      placeholder={q.placeholder || "https://"}
                      value={typeof current === "string" ? current : ""}
                      onChange={(e) => setUrlDetail(q.id, e.target.value)}
                    />
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {(q.options || []).map((opt) => {
                        const isSelected =
                          q.type === "multi"
                            ? Array.isArray(current) && current.includes(opt)
                            : current === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              q.type === "multi"
                                ? toggleMultiDetail(q.id, opt)
                                : setSingleDetail(q.id, opt)
                            }
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                              isSelected
                                ? "border-accent bg-accent text-white shadow-sm"
                                : "border-border bg-bg text-ink-secondary hover:border-ink/30 hover:text-ink"
                            }`}
                          >
                            {isSelected ? <Check className="h-3 w-3" /> : null}
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Budget band with INR / USD toggle */}
            <div className="space-y-2 border-t border-border pt-4">
              <div className="flex items-center justify-between gap-2">
                <Label className="text-xs font-medium text-ink sm:text-sm">
                  Estimated budget
                </Label>
                <div className="inline-flex rounded-full border border-border bg-bg-soft p-0.5 text-[11px] font-medium">
                  {(["INR", "USD"] as const).map((curr) => (
                    <button
                      key={curr}
                      type="button"
                      onClick={() => {
                        setCurrency(curr);
                        setValue("budget", "");
                      }}
                      className={`rounded-full px-2.5 py-0.5 transition-colors ${
                        currency === curr
                          ? "bg-bg text-ink shadow-sm"
                          : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      {curr}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {BUDGET_OPTIONS[currency].map((opt) => {
                  const selected = budget === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setValue("budget", selected ? "" : opt)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                        selected
                          ? "border-accent bg-accent-soft text-accent"
                          : "border-border bg-bg text-ink-secondary hover:border-ink/30 hover:text-ink"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Timeline */}
            <div className="space-y-2">
              <Label className="text-xs font-medium text-ink sm:text-sm">
                Target timeline
              </Label>
              <div className="flex flex-wrap gap-2">
                {TIMELINE_OPTIONS.map((opt) => {
                  const selected = timeline === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setValue("timeline", selected ? "" : opt)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                        selected
                          ? "border-accent bg-accent-soft text-accent"
                          : "border-border bg-bg text-ink-secondary hover:border-ink/30 hover:text-ink"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {stepError ? (
              <p className="text-xs font-medium text-rose-600" role="alert">
                {stepError}
              </p>
            ) : null}
          </motion.div>
        ) : (
          <motion.div
            key="step-3"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="space-y-4"
          >
            {/* Compact selection summary */}
            {summaryChips.length > 0 ? (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-bg-soft px-3 py-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {summaryChips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-border bg-bg px-2.5 py-0.5 text-[11px] font-medium text-ink-secondary"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="text-xs font-medium text-accent hover:underline"
                >
                  Edit
                </button>
              </div>
            ) : null}

            <div
              className={`grid gap-4 ${compact ? "sm:grid-cols-1" : "sm:grid-cols-2"}`}
            >
              <div className="space-y-1.5">
                <Label htmlFor="lead-name">Name *</Label>
                <Input
                  id="lead-name"
                  autoComplete="name"
                  placeholder="Your full name"
                  {...register("name")}
                />
                {errors.name ? (
                  <p className="text-xs text-rose-600">{errors.name.message}</p>
                ) : null}
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <Label htmlFor="lead-email">Email *</Label>
                  {emailType === "work" ? (
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-medium uppercase text-emerald-700">
                      <CheckCircle2 className="h-3 w-3" />
                      Work
                    </span>
                  ) : emailIsValid ? (
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-medium uppercase text-ink-muted">
                      <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                      Valid
                    </span>
                  ) : null}
                </div>
                <Input
                  id="lead-email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder="you@company.com"
                  {...register("email")}
                />
                {emailSuggestion ? (
                  <p className="text-xs text-amber-700">
                    Did you mean{" "}
                    <button
                      type="button"
                      className="font-semibold underline"
                      onClick={() =>
                        setValue("email", emailSuggestion, {
                          shouldValidate: true,
                        })
                      }
                    >
                      {emailSuggestion}
                    </button>
                    ?
                  </p>
                ) : errors.email ? (
                  <p className="text-xs text-rose-600">{errors.email.message}</p>
                ) : null}
              </div>
            </div>

            <div
              className={`grid gap-4 ${compact ? "sm:grid-cols-1" : "sm:grid-cols-2"}`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <Label htmlFor="lead-phone">Phone *</Label>
                  {phoneIsValid ? (
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-medium uppercase text-emerald-700">
                      <CheckCircle2 className="h-3 w-3" />
                      Verified format
                    </span>
                  ) : null}
                </div>
                <Controller
                  name="countryCode"
                  control={control}
                  render={({ field: countryField }) => (
                    <Controller
                      name="phoneNational"
                      control={control}
                      render={({ field: phoneField }) => (
                        <PhoneCountryInput
                          id="lead-phone"
                          countryCode={countryField.value}
                          national={phoneField.value}
                          onCountryChange={countryField.onChange}
                          onNationalChange={phoneField.onChange}
                          error={
                            errors.phoneNational?.message ||
                            errors.countryCode?.message
                          }
                        />
                      )}
                    />
                  )}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="lead-company">Company (optional)</Label>
                <Input
                  id="lead-company"
                  autoComplete="organization"
                  placeholder="Company or startup name"
                  {...register("company")}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="lead-service">Primary service *</Label>
              <Controller
                name="serviceInterest"
                control={control}
                render={({ field }) => (
                  <ServiceSearchSelect
                    id="lead-service"
                    value={field.value}
                    onChange={field.onChange}
                    error={errors.serviceInterest?.message}
                  />
                )}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="lead-message">Project brief *</Label>
              <Textarea
                id="lead-message"
                rows={compact ? 3 : 4}
                placeholder={
                  activeTrack?.messagePlaceholder ||
                  "Goals, timeline, and anything we should know…"
                }
                {...register("message")}
              />
              {errors.message ? (
                <p className="text-xs text-rose-600">{errors.message.message}</p>
              ) : null}
            </div>

            <div className="space-y-1.5">
              <Label>How did you find us? (optional)</Label>
              <div className="flex flex-wrap gap-1.5">
                {HEARD_FROM_OPTIONS.map((opt) => {
                  const selected = heardFromValue === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        setValue("heardFrom", selected ? "" : opt)
                      }
                      className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                        selected
                          ? "border-accent bg-accent-soft text-accent"
                          : "border-border bg-bg text-ink-secondary hover:border-ink/30"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {serverError ? (
              <p
                className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700"
                role="alert"
              >
                {serverError}
              </p>
            ) : null}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );

  const navButtons = (
    <div className="flex items-center justify-between gap-3">
      {step > 1 ? (
        <Button
          type="button"
          variant="outline"
          size={stickySubmit ? "default" : "lg"}
          onClick={() => {
            setStepError(null);
            setStep((prev) => (prev === 3 ? 2 : 1));
          }}
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
      ) : (
        <span className="text-xs text-ink-muted">
          No spam · reply in 1–2 business days
        </span>
      )}

      {step === 1 ? (
        <Button
          type="button"
          size={stickySubmit ? "default" : "lg"}
          disabled={!activeTrack}
          onClick={() => {
            if (activeTrack) setStep(2);
          }}
        >
          Continue
          <ArrowRight className="h-4 w-4" />
        </Button>
      ) : step === 2 ? (
        <Button
          type="button"
          size={stickySubmit ? "default" : "lg"}
          onClick={goFromStep2To3}
        >
          Next: Contact
          <ArrowRight className="h-4 w-4" />
        </Button>
      ) : (
        <Button
          type="submit"
          size={stickySubmit ? "default" : "lg"}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Sending…" : submitLabel}
        </Button>
      )}
    </div>
  );

  if (stickySubmit) {
    return (
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex h-full min-h-0 flex-col"
        noValidate
      >
        <div
          data-lenis-prevent
          data-lenis-prevent-wheel
          data-lenis-prevent-touch
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 [-webkit-overflow-scrolling:touch] [scrollbar-gutter:stable] md:px-6"
        >
          {stepContent}
        </div>
        <div className="shrink-0 border-t border-border bg-bg px-5 py-3 md:px-6">
          {navButtons}
        </div>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <div>{stepContent}</div>
      <div className="border-t border-border pt-4">{navButtons}</div>
    </form>
  );
}
