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
  ChevronDown,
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

const TRACK_META: Record<
  ProjectTrackId,
  {
    icon: React.ComponentType<{ className?: string }>;
    tint: string;
    activeTint: string;
  }
> = {
  website: {
    icon: Globe,
    tint: "bg-sky-50 text-sky-600",
    activeTint: "bg-sky-600 text-white",
  },
  "mvp-saas": {
    icon: Rocket,
    tint: "bg-indigo-50 text-indigo-600",
    activeTint: "bg-indigo-600 text-white",
  },
  "ai-agent": {
    icon: Bot,
    tint: "bg-emerald-50 text-emerald-600",
    activeTint: "bg-emerald-600 text-white",
  },
  "mobile-app": {
    icon: Smartphone,
    tint: "bg-amber-50 text-amber-600",
    activeTint: "bg-amber-500 text-white",
  },
  "brand-seo": {
    icon: Palette,
    tint: "bg-rose-50 text-rose-600",
    activeTint: "bg-rose-600 text-white",
  },
  "custom-enterprise": {
    icon: Layers,
    tint: "bg-slate-100 text-slate-700",
    activeTint: "bg-ink text-white",
  },
};

const BRIEF_STARTERS = [
  "Looking for a quote and timeline estimate.",
  "Want to launch an MVP and validate fast.",
  "Need a quick discovery call to discuss scope.",
] as const;

const STEP_TITLES = [
  { num: 1, label: "Project" },
  { num: 2, label: "Scope" },
  { num: 3, label: "You" },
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
  const [showOptionalStep2, setShowOptionalStep2] = useState(false);
  const [showOptionalStep3, setShowOptionalStep3] = useState(false);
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
  const messageValue = watch("message") || "";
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

  // Split track questions into required (always visible) vs optional (collapsible)
  const requiredQuestions = useMemo(
    () => (activeTrack ? activeTrack.questions.filter((q) => q.required) : []),
    [activeTrack],
  );
  const optionalQuestions = useMemo(
    () => (activeTrack ? activeTrack.questions.filter((q) => !q.required) : []),
    [activeTrack],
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
      setShowOptionalStep2(false);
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
      setStepError("Pick what you are building first.");
      setStep(1);
      return;
    }
    for (const q of requiredQuestions) {
      const val = projectDetails[q.id];
      const hasVal = Array.isArray(val)
        ? val.length > 0
        : typeof val === "string" && val.trim().length > 0;
      if (!hasVal) {
        setStepError(`Pick an option for "${q.label}"`);
        return;
      }
    }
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
      setShowOptionalStep2(false);
      setShowOptionalStep3(false);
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

  const stepProgress = (
    <div className="mb-6 flex items-center justify-between gap-3">
      <div className="flex items-center gap-1.5">
        {STEP_TITLES.map((s) => {
          const isCurrent = step === s.num;
          const isDone = step > s.num;
          const canJump = s.num < step || (s.num === 2 && Boolean(activeTrack));
          return (
            <button
              key={s.num}
              type="button"
              disabled={!canJump}
              onClick={() => {
                if (canJump) {
                  setStepError(null);
                  setStep(s.num);
                }
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-all ${
                isCurrent
                  ? "bg-accent-soft text-accent"
                  : isDone
                    ? "text-ink-secondary hover:bg-bg-soft"
                    : "text-ink-muted"
              } ${canJump ? "cursor-pointer" : "cursor-default"}`}
            >
              <span
                className={`inline-flex h-4 w-4 items-center justify-center rounded-full font-mono text-[10px] font-semibold ${
                  isDone
                    ? "bg-accent text-white"
                    : isCurrent
                      ? "bg-accent text-white"
                      : "bg-border text-ink-muted"
                }`}
              >
                {isDone ? <Check className="h-2.5 w-2.5" /> : s.num}
              </span>
              <span>{s.label}</span>
            </button>
          );
        })}
      </div>
      <span className="font-mono text-[11px] tabular-nums text-ink-muted">
        {step}/3
      </span>
    </div>
  );

  const summaryChips = [
    activeTrack?.shortLabel,
    budget || null,
    timeline || null,
  ].filter(Boolean) as string[];

  function renderQuestion(q: (typeof requiredQuestions)[number]) {
    const current = projectDetails[q.id];
    return (
      <div key={q.id} className="space-y-2.5">
        <Label className="text-sm font-medium text-ink">
          {q.label}
          {q.required ? (
            <span className="ml-1 text-accent">*</span>
          ) : (
            <span className="ml-1.5 text-xs font-normal text-ink-muted">
              optional
            </span>
          )}
        </Label>

        {q.type === "url" ? (
          <Input
            type="url"
            inputMode="url"
            placeholder={q.placeholder || "https://"}
            value={typeof current === "string" ? current : ""}
            onChange={(e) => setUrlDetail(q.id, e.target.value)}
            className="rounded-xl bg-bg"
          />
        ) : (
          <div className="flex flex-wrap gap-2">
            {(q.options || []).map((opt) => {
              const isSelected =
                q.type === "multi"
                  ? Array.isArray(current) && current.includes(opt)
                  : current === opt;
              return (
                <motion.button
                  key={opt}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() =>
                    q.type === "multi"
                      ? toggleMultiDetail(q.id, opt)
                      : setSingleDetail(q.id, opt)
                  }
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors sm:text-[13px] ${
                    isSelected
                      ? "border-accent bg-accent text-white shadow-sm"
                      : "border-border bg-bg text-ink-secondary hover:border-ink/30 hover:bg-bg-soft hover:text-ink"
                  }`}
                >
                  {isSelected ? <Check className="h-3.5 w-3.5" /> : null}
                  {opt}
                </motion.button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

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

      {stepProgress}

      <AnimatePresence mode="wait" initial={false}>
        {step === 1 ? (
          <motion.div
            key="step-1"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-5"
          >
            <div>
              <h3 className="font-display text-lg font-semibold tracking-tight text-ink sm:text-xl">
                What are we building together?
              </h3>
              <p className="mt-1 text-sm text-ink-secondary">
                Tap a card — we&apos;ll tailor the next step for you.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PROJECT_TRACKS.map((track) => {
                const meta = TRACK_META[track.id];
                const Icon = meta.icon;
                const selected = projectType === track.id;
                return (
                  <motion.button
                    key={track.id}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => selectTrack(track.id)}
                    className={`group flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                      selected
                        ? "border-accent bg-accent-soft/50 shadow-sm"
                        : "border-border bg-bg hover:border-ink/25 hover:bg-bg-soft/70 hover:shadow-sm"
                    }`}
                  >
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        selected ? meta.activeTint : meta.tint
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-ink">
                          {track.label}
                        </span>
                        <ArrowRight
                          className={`h-3.5 w-3.5 transition-transform ${
                            selected
                              ? "translate-x-0 text-accent"
                              : "-translate-x-1 text-ink-muted opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                          }`}
                        />
                      </span>
                      <span className="mt-0.5 block text-xs leading-snug text-ink-muted">
                        {track.description}
                      </span>
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        ) : step === 2 && activeTrack ? (
          <motion.div
            key={`step-2-${activeTrack.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent">
                  <Sparkles className="h-3 w-3" />
                  {activeTrack.label}
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold tracking-tight text-ink sm:text-xl">
                  Nice pick! Just one quick question
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="shrink-0 text-xs font-medium text-ink-muted hover:text-ink hover:underline"
              >
                Change
              </button>
            </div>

            {/* Required branch question(s) */}
            <div className="space-y-5">
              {requiredQuestions.map(renderQuestion)}
            </div>

            {/* Budget + Timeline (compact, clean, optional) */}
            <div className="space-y-4 rounded-2xl border border-border bg-bg-soft/70 p-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Label className="text-xs font-medium text-ink-secondary">
                    Budget range{" "}
                    <span className="font-normal text-ink-muted">
                      (optional)
                    </span>
                  </Label>
                  <div className="inline-flex rounded-full border border-border bg-bg p-0.5 text-[11px] font-medium">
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
                            ? "bg-accent text-white"
                            : "text-ink-muted hover:text-ink"
                        }`}
                      >
                        {curr}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {BUDGET_OPTIONS[currency].map((opt) => {
                    const selected = budget === opt;
                    return (
                      <motion.button
                        key={opt}
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        onClick={() => setValue("budget", selected ? "" : opt)}
                        className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                          selected
                            ? "border-accent bg-accent-soft text-accent"
                            : "border-border bg-bg text-ink-secondary hover:border-ink/30"
                        }`}
                      >
                        {opt}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-medium text-ink-secondary">
                  Timeline{" "}
                  <span className="font-normal text-ink-muted">(optional)</span>
                </Label>
                <div className="flex flex-wrap gap-1.5">
                  {TIMELINE_OPTIONS.map((opt) => {
                    const selected = timeline === opt;
                    return (
                      <motion.button
                        key={opt}
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        onClick={() => setValue("timeline", selected ? "" : opt)}
                        className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                          selected
                            ? "border-accent bg-accent-soft text-accent"
                            : "border-border bg-bg text-ink-secondary hover:border-ink/30"
                        }`}
                      >
                        {opt}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Collapsible extra scope details */}
            {optionalQuestions.length > 0 ? (
              <div>
                <button
                  type="button"
                  onClick={() => setShowOptionalStep2((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary transition-colors hover:text-ink"
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      showOptionalStep2 ? "rotate-180" : ""
                    }`}
                  />
                  {showOptionalStep2
                    ? "Hide extra details"
                    : "Add extra scope details (optional)"}
                </button>
                <AnimatePresence initial={false}>
                  {showOptionalStep2 ? (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.18 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 space-y-4 border-l-2 border-border pl-4">
                        {optionalQuestions.map(renderQuestion)}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            ) : null}

            {stepError ? (
              <p className="text-xs font-medium text-rose-600" role="alert">
                {stepError}
              </p>
            ) : null}
          </motion.div>
        ) : (
          <motion.div
            key="step-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            <div>
              <h3 className="font-display text-lg font-semibold tracking-tight text-ink sm:text-xl">
                Almost done — where should we reply?
              </h3>
              {summaryChips.length > 0 ? (
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  {summaryChips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-border bg-bg-soft px-2.5 py-0.5 text-[11px] font-medium text-ink-secondary"
                    >
                      {chip}
                    </span>
                  ))}
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="ml-1 text-xs font-medium text-accent hover:underline"
                  >
                    Edit
                  </button>
                </div>
              ) : null}
            </div>

            {/* Required fields only: Name, Email, Phone, Short Brief */}
            <div
              className={`grid gap-4 ${compact ? "sm:grid-cols-1" : "sm:grid-cols-2"}`}
            >
              <div className="space-y-1.5">
                <Label htmlFor="lead-name">Name *</Label>
                <Input
                  id="lead-name"
                  autoComplete="name"
                  placeholder="Your name"
                  className="rounded-xl"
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
                  className="rounded-xl"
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

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="lead-phone">Phone / WhatsApp *</Label>
                {phoneIsValid ? (
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] font-medium uppercase text-emerald-700">
                    <CheckCircle2 className="h-3 w-3" />
                    Looks good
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

            <div className="space-y-2">
              <Label htmlFor="lead-message">Short goal *</Label>
              <div className="flex flex-wrap gap-1.5">
                {BRIEF_STARTERS.map((starter) => (
                  <button
                    key={starter}
                    type="button"
                    onClick={() =>
                      setValue("message", starter, { shouldValidate: true })
                    }
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      messageValue === starter
                        ? "border-accent bg-accent-soft text-accent"
                        : "border-border bg-bg-soft text-ink-secondary hover:border-ink/25 hover:text-ink"
                    }`}
                  >
                    {starter.replace(/\.$/, "")}
                  </button>
                ))}
              </div>
              <Textarea
                id="lead-message"
                rows={compact ? 2 : 3}
                placeholder={
                  activeTrack?.messagePlaceholder ||
                  "One or two lines about what you want to build…"
                }
                className="rounded-xl"
                {...register("message")}
              />
              {errors.message ? (
                <p className="text-xs text-rose-600">{errors.message.message}</p>
              ) : null}
            </div>

            {/* Optional details collapsed by default */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setShowOptionalStep3((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary transition-colors hover:text-ink"
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    showOptionalStep3 ? "rotate-180" : ""
                  }`}
                />
                {showOptionalStep3
                  ? "Hide optional details"
                  : "Add company or referral source (optional)"}
              </button>
              <AnimatePresence initial={false}>
                {showOptionalStep3 ? (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.18 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3 space-y-4 rounded-2xl border border-border bg-bg-soft/60 p-4">
                      <div
                        className={`grid gap-4 ${compact ? "sm:grid-cols-1" : "sm:grid-cols-2"}`}
                      >
                        <div className="space-y-1.5">
                          <Label htmlFor="lead-company">Company</Label>
                          <Input
                            id="lead-company"
                            autoComplete="organization"
                            placeholder="Company or startup"
                            className="rounded-xl bg-bg"
                            {...register("company")}
                          />
                        </div>
                        <div className="space-y-1.5">
                          <Label htmlFor="lead-service">Service</Label>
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
                      </div>
                      <div className="space-y-1.5">
                        <Label>How did you find us?</Label>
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
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            {serverError ? (
              <p
                className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700"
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
          ~30 sec · no spam · reply within 24h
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
          Next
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
