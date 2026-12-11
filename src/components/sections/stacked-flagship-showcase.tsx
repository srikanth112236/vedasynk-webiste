"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, CheckCircle2, Compass, Layers, Rocket, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OpenLeadButton } from "@/components/forms/open-lead-button";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const DELIVERY_STAGES = [
  {
    code: "01",
    eyebrow: "How we work · Stage 01",
    title: "Discovery & Fixed Written Scope",
    description:
      "We map your business bottlenecks, customer journey, and revenue goals—then lock a plain-English scope, timeline, and weekly milestone plan before a single line of code is written.",
    duration: "Week 1 · Alignment",
    icon: Compass,
    cardHeading: "Scope & Architecture Blueprint",
    deliverables: [
      "Clear buyer flow & sitemap structure",
      "Written milestone schedule & fixed scope",
      "Tool consolidation audit (what to replace)",
      "SEO & AI search (AEO/GEO) keyword map",
    ],
  },
  {
    code: "02",
    eyebrow: "How we work · Stage 02",
    title: "Brand, UX & Interactive Prototype",
    description:
      "You review clickable screens and real messaging early—so your leadership team approves the look, user flow, and mobile experience before full engineering begins.",
    duration: "Weeks 2–3 · Design Sign-off",
    icon: Layers,
    cardHeading: "Design System & Clickable Flows",
    deliverables: [
      "Desktop & mobile UI designed for conversion",
      "Plain-English copy structured for buyers",
      "Brand identity, type & color consistency",
      "Zero surprise redesigns mid-build",
    ],
  },
  {
    code: "03",
    eyebrow: "How we work · Stage 03",
    title: "Full-Stack Build & Weekly Live Demos",
    description:
      "Our senior engineers build your website, custom software, or AI system in short weekly sprints—giving you a live staging link to click and test every Friday.",
    duration: "Weeks 4–10 · Weekly Sprints",
    icon: Rocket,
    cardHeading: "Production Engineering & QA",
    deliverables: [
      "Fast, mobile-first web & app performance",
      "CRM, calendar, payment & AI integrations",
      "Automated testing & security hardening",
      "Weekly staging demos with founder leads",
    ],
  },
  {
    code: "04",
    eyebrow: "How we work · Stage 04",
    title: "Launch, Search Visibility & Growth",
    description:
      "We handle production launch, analytics, Google indexing, and post-launch optimization—so your platform keeps earning traffic, calls, and customers after day one.",
    duration: "Launch & Ongoing · Compounding ROI",
    icon: TrendingUp,
    cardHeading: "Go-Live, SEO & Conversion",
    deliverables: [
      "Core Web Vitals & structured schema live",
      "Team training & clean handover docs",
      "Conversion tracking & lead routing active",
      "Continuous improvements from real data",
    ],
  },
] as const;

export function StackedFlagshipShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]", root);
      if (cards.length < 2) return;

      cards.forEach((card, idx) => {
        if (idx === 0) {
          gsap.set(card, { yPercent: 0, scale: 1, opacity: 1 });
        } else {
          // Keep the incoming card opaque: two translucent text cards overlapping
          // reads as ghosted copy. It slides over the outgoing card instead.
          gsap.set(card, { yPercent: 106, scale: 1, opacity: 1 });
        }
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 64px",
          end: `+=${(cards.length - 1) * 90}%`,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = Math.min(
              cards.length - 1,
              Math.floor(self.progress * cards.length * 0.99),
            );
            setActiveIdx(idx);
          },
        },
      });

      cards.forEach((card, idx) => {
        if (idx === 0) return;
        const stepStart = idx - 1;
        tl.to(
          cards[idx - 1],
          {
            scale: 0.96,
            yPercent: -3,
            duration: 0.8,
            ease: "power2.out",
          },
          stepStart,
        );
        tl.to(
          card,
          {
            yPercent: 0,
            scale: 1,
            duration: 0.8,
            ease: "power2.out",
          },
          stepStart,
        );
      });
    });

    mm.add("(max-width: 1023px)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]", root);
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 18 },
          {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 86%",
              end: "top 52%",
              scrub: true,
            },
          },
        );
      });
    });

    return () => mm.revert();
  }, []);

  const current = DELIVERY_STAGES[activeIdx] ?? DELIVERY_STAGES[0];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-border bg-bg py-20 lg:flex lg:min-h-[calc(100svh-4rem)] lg:items-center lg:py-12"
    >
      <div className="container-page grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">
        {/* Left: How we work & what you get at each stage */}
        <div>
          <div className="flex items-center gap-2">
            {DELIVERY_STAGES.map((stage, idx) => (
              <span
                key={stage.code}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  idx === activeIdx
                    ? "w-8 bg-accent"
                    : idx < activeIdx
                      ? "w-3 bg-accent/40"
                      : "w-3 bg-border",
                )}
              />
            ))}
            <span className="ml-2 font-mono text-xs text-ink-muted tabular-nums">
              {current.code} / 04
            </span>
          </div>

          <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-accent">
            {current.eyebrow}
          </p>
          <h2 className="mt-3 text-balance font-display text-3xl tracking-tight text-ink md:text-4xl lg:text-5xl">
            {current.title}
          </h2>
          <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-ink-secondary md:text-lg">
            {current.description}
          </p>
          <p className="mt-4 font-mono text-xs font-medium text-ink-muted tabular-nums">
            {current.duration}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <OpenLeadButton size="lg">
              Start your project
              <ArrowRight className="h-4 w-4" />
            </OpenLeadButton>
            <Button asChild size="lg" variant="outline">
              <Link href="/process">See full process</Link>
            </Button>
          </div>
        </div>

        {/* Right: Opaque stacked delivery stage cards */}
        <div className="space-y-6 lg:relative lg:h-[23rem] lg:overflow-hidden lg:space-y-0">
          {DELIVERY_STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            return (
              <div
                key={stage.code}
                data-stack-card
                style={{ zIndex: idx + 1 }}
                className="overflow-hidden rounded-3xl border border-border bg-bg shadow-[0_24px_60px_-28px_oklch(16%_0.02_250/0.16)] lg:absolute lg:inset-0"
              >
                <div className="flex items-center justify-between gap-2 border-b border-border bg-bg-soft px-6 py-4">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0 text-accent" />
                    <span className="min-w-0 font-mono text-xs font-semibold text-ink tabular-nums">
                      {stage.code} · {stage.cardHeading}
                    </span>
                  </div>
                  <span className="shrink-0 rounded-full bg-bg px-2.5 py-0.5 font-mono text-[11px] text-accent">
                    {stage.duration}
                  </span>
                </div>

                <div className="p-6 md:p-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                    Key deliverables in this stage
                  </p>
                  <ul className="mt-4 space-y-3.5">
                    {stage.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 rounded-xl border border-border/80 bg-bg-soft px-4 py-3 text-sm font-medium text-ink"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
