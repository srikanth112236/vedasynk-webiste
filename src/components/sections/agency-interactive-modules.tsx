"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Check,
  Minus,
  PhoneCall,
  Play,
  Square,
  Volume2,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/sections/section-heading";
import { useLeadModal } from "@/components/forms/lead-modal";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const SAAS_TOOLS = [
  { id: "web", name: "Website & CMS", usd: 79, inr: 6500 },
  { id: "crm", name: "CRM & Lead Pipeline", usd: 99, inr: 8200 },
  { id: "sched", name: "Dispatch & Scheduling", usd: 89, inr: 7400 },
  { id: "bill", name: "Invoicing & Payroll", usd: 119, inr: 9800 },
  { id: "mail", name: "Email Campaigns", usd: 59, inr: 4900 },
] as const;

const CALL_TRANSCRIPT = [
  {
    speaker: "Caller",
    time: "00:01",
    text: "Hi, do you have an opening for a dental consultation tomorrow morning?",
  },
  {
    speaker: "VedaVoice AI",
    time: "00:02",
    text: "Answered on first ring. Yes—Dr. Nair has 10:30 AM and 11:30 AM open tomorrow. Which works best?",
  },
  {
    speaker: "Caller",
    time: "00:08",
    text: "11:30 AM works great. My name is Rohan.",
  },
  {
    speaker: "VedaVoice AI",
    time: "00:11",
    text: "Booked for 11:30 AM tomorrow. Calendar invite and SMS confirmation sent.",
  },
] as const;

const COMPARISON_ROWS = [
  {
    topic: "Team & accountability",
    oldWay: "3 separate vendors (design, dev, marketing) blaming each other",
    vedasynk: "1 senior team from strategy and design to code and growth",
  },
  {
    topic: "Tools & operations",
    oldWay: "5 disconnected subscriptions, manual CSV exports, lost leads",
    vedasynk: "One unified platform—website, CRM, booking, billing, and payroll",
  },
  {
    topic: "Delivery visibility",
    oldWay: "Weeks of silence followed by rigid change-order surprises",
    vedasynk: "Clear written scope, weekly live demos, and milestone sign-offs",
  },
  {
    topic: "Search & AI visibility",
    oldWay: "Pretty pages added without technical SEO or AI answer structure",
    vedasynk: "Built for Google Core Web Vitals, SEO, and AI search (AEO/GEO)",
  },
  {
    topic: "Missed customer calls",
    oldWay: "Voicemail after 6 PM and lost leads when staff are busy",
    vedasynk: "Optional 24/7 VedaVoice AI receptionist that books on the 1st ring",
  },
] as const;

export function ToolsSavingsAndVoiceSection() {
  const ref = useRef<HTMLElement>(null);
  const { openLeadModal } = useLeadModal();

  // #1 Cost Calculator state
  const [selected, setSelected] = useState<string[]>([
    "web",
    "crm",
    "sched",
    "bill",
    "mail",
  ]);
  const [currency, setCurrency] = useState<"USD" | "INR">("USD");

  // #3 VedaVoice simulator state
  const [playing, setPlaying] = useState(false);
  const [step, setStep] = useState(0);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-interactive-panel]",
        { y: 28, opacity: 0.45 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top 85%",
            end: "top 40%",
            scrub: true,
          },
        },
      );
    }, root);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStep((prev) => {
        if (prev >= CALL_TRANSCRIPT.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2600);
    return () => window.clearInterval(timer);
  }, [playing]);

  const toggleTool = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const monthlyTotal = SAAS_TOOLS.filter((t) => selected.includes(t.id)).reduce(
    (sum, t) => sum + (currency === "USD" ? t.usd : t.inr),
    0,
  );
  const annualTotal = monthlyTotal * 12;

  const formatMoney = (val: number) =>
    currency === "USD"
      ? `$${val.toLocaleString("en-US")}`
      : `₹${val.toLocaleString("en-IN")}`;

  const handlePlayToggle = () => {
    if (playing) {
      setPlaying(false);
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      return;
    }
    setStep(0);
    setPlaying(true);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(
        "Hello, thanks for calling. Dr. Nair has 10:30 AM and 11:30 AM open tomorrow. I have booked your 11:30 AM slot and sent your calendar confirmation.",
      );
      utter.rate = 1.02;
      window.speechSynthesis.speak(utter);
    }
  };

  return (
    <section
      ref={ref}
      className="border-y border-border bg-bg-soft py-20 md:py-24"
    >
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* #1 Interactive 5 Tools vs 1 System Cost Calculator */}
          <div
            data-interactive-panel
            className="min-w-0 rounded-3xl border border-border bg-bg p-5 shadow-[0_18px_50px_-32px_oklch(16%_0.02_250/0.14)] sm:p-7 lg:col-span-7 md:p-9"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                5 tools vs. 1 system
              </p>
              <div
                className="inline-flex rounded-full border border-border bg-bg-soft p-0.5 font-mono text-[11px]"
                role="group"
                aria-label="Select currency"
              >
                {(["USD", "INR"] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCurrency(c)}
                    className={cn(
                      "inline-flex min-h-11 items-center rounded-full px-4 transition-colors",
                      currency === c
                        ? "bg-ink text-white"
                        : "text-ink-secondary hover:text-ink",
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink md:text-3xl">
              See what scattered subscriptions cost you every year
            </h2>
            <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-ink-secondary">
              Toggle the separate tools your business pays for today. One
              unified Vedasynk platform replaces them under one login.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {SAAS_TOOLS.map((tool) => {
                const active = selected.includes(tool.id);
                return (
                  <button
                    key={tool.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleTool(tool.id)}
                    className={cn(
                      "inline-flex min-h-11 items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors",
                      active
                        ? "border-accent bg-accent-soft text-accent"
                        : "border-border bg-bg-soft text-ink-secondary hover:border-ink/30",
                    )}
                  >
                    <Check
                      className={cn(
                        "h-3.5 w-3.5",
                        active ? "opacity-100" : "opacity-25",
                      )}
                    />
                    <span>{tool.name}</span>
                    <span className="font-mono text-[11px] opacity-80 tabular-nums">
                      {formatMoney(currency === "USD" ? tool.usd : tool.inr)}/mo
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-7 grid gap-4 rounded-2xl border border-border bg-bg-soft p-5 sm:grid-cols-2 sm:items-center">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Estimated tool spend
                </p>
                <p className="mt-1 font-mono text-3xl font-semibold text-ink tabular-nums">
                  {formatMoney(annualTotal)}
                  <span className="text-sm font-normal text-ink-muted">
                    /yr
                  </span>
                </p>
                <p className="mt-1 text-xs text-ink-secondary">
                  Across {selected.length} separate tools ({formatMoney(monthlyTotal)}/mo)
                </p>
              </div>
              <div className="sm:text-right">
                <Button
                  type="button"
                  onClick={() =>
                    openLeadModal({
                      title: "Consolidate into 1 platform",
                      description: `Replacing ${selected.length} separate tools (${formatMoney(annualTotal)}/yr) with one unified Vedasynk system.`,
                    })
                  }
                >
                  Consolidate into 1 system
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* #3 Playable VedaVoice Live Call Demo */}
          <div
            data-interactive-panel
            className="flex min-w-0 flex-col justify-between rounded-3xl border border-border bg-bg p-5 shadow-[0_18px_50px_-32px_oklch(16%_0.02_250/0.14)] sm:p-7 lg:col-span-5 md:p-9"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.18em] text-success">
                  <PhoneCall className="h-3.5 w-3.5" />
                  VedaVoice Live Demo
                </span>
                <span className="rounded-full bg-bg-soft px-2.5 py-0.5 font-mono text-[10px] text-ink-muted">
                  15s simulation
                </span>
              </div>

              <h3 className="mt-3 text-xl font-semibold tracking-tight text-ink md:text-2xl">
                Hear AI answer &amp; book on the first ring
              </h3>

              <div className="mt-5 flex items-center gap-3 rounded-2xl border border-border bg-bg-soft p-3.5">
                <button
                  type="button"
                  onClick={handlePlayToggle}
                  aria-label={playing ? "Stop call demo" : "Play call demo"}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-white transition-transform hover:scale-105"
                >
                  {playing ? (
                    <Square className="h-4 w-4" />
                  ) : (
                    <Play className="ml-0.5 h-4 w-4" />
                  )}
                </button>
                <div className="flex flex-1 items-center gap-1">
                  {[35, 65, 45, 85, 55, 95, 60, 75, 40, 80, 50, 65].map(
                    (h, idx) => (
                      <div
                        key={idx}
                        className={cn(
                          "h-6 flex-1 rounded-full transition-all duration-300",
                          playing
                            ? "animate-pulse bg-accent"
                            : "bg-border",
                        )}
                        style={{
                          height: `${Math.max(22, playing ? h : h * 0.45)}%`,
                        }}
                      />
                    ),
                  )}
                </div>
                <Volume2 className="h-4 w-4 shrink-0 text-ink-muted" />
              </div>

              <div className="mt-4 space-y-2.5">
                {CALL_TRANSCRIPT.slice(0, step + 1).map((line) => (
                  <div
                    key={line.time}
                    className={cn(
                      "rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed",
                      line.speaker === "VedaVoice AI"
                        ? "border-accent/25 bg-accent-soft/60 text-ink"
                        : "border-border bg-bg-soft text-ink-secondary",
                    )}
                  >
                    <div className="mb-1 flex items-center justify-between font-mono text-[10px]">
                      <span className="font-semibold text-ink">
                        {line.speaker}
                      </span>
                      <span className="text-ink-muted tabular-nums">
                        {line.time}
                      </span>
                    </div>
                    {line.text}
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-5 font-mono text-[11px] text-ink-muted">
              Click play to step through live call booking &amp; voice playback.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AgencyComparisonTable() {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-compare-row]",
        { y: 20, opacity: 0.4 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top 85%",
            end: "top 42%",
            scrub: true,
          },
        },
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="bg-bg py-20 md:py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Compare"
          title="Why growing teams switch to Vedasynk"
          description="Side-by-side: traditional multi-vendor agencies vs. one accountable product and growth team."
        />

        <div className="mt-12 overflow-hidden rounded-3xl border border-border bg-bg">
          <div className="hidden grid-cols-12 border-b border-border bg-bg-soft px-6 py-4 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted md:grid">
            <div className="col-span-3">Area</div>
            <div className="col-span-4">Traditional Agency Way</div>
            <div className="col-span-5 text-accent">Vedasynk Way</div>
          </div>

          <div className="divide-y divide-border">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.topic}
                data-compare-row
                className="grid gap-3 px-6 py-5 md:grid-cols-12 md:items-center md:gap-6"
              >
                <div className="font-semibold text-ink md:col-span-3">
                  {row.topic}
                </div>
                <div className="flex items-start gap-2.5 text-sm text-ink-muted md:col-span-4">
                  <Minus className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted/60" />
                  <span>{row.oldWay}</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm font-medium text-ink md:col-span-5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{row.vedasynk}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
