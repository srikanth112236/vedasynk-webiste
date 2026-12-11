"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Globe, Layers, PhoneCall, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

const HERO_CAPABILITIES = [
  {
    id: "websites",
    tab: "01 · Websites",
    title: "Conversion-Focused Websites",
    tag: "4–8 weeks · Built for Google & AI Search",
    href: "/services/web-development",
    icon: Globe,
    headline: "Fast, search-ready websites that turn visitors into booked calls.",
    points: [
      "Clear messaging & buyer-friendly page structure",
      "Technical SEO + AI search (AEO/GEO) schema included",
      "Edit pages, pricing & blog anytime without a developer",
    ],
  },
  {
    id: "software",
    tab: "02 · Software",
    title: "All-in-One Business Platforms",
    tag: "8–14 weeks · 1 Login, Zero Spreadsheets",
    href: "/services/software-development",
    icon: Layers,
    headline: "Unite leads, scheduling, quotes, invoices, and payroll in one place.",
    points: [
      "Custom workflows built around how your team works",
      "Role-based access for owners, sales, ops & staff",
      "Replaces 4–5 disconnected SaaS subscriptions",
    ],
  },
  {
    id: "ai",
    tab: "03 · AI Systems",
    title: "24/7 AI Voice & Hiring Agents",
    tag: "4–8 weeks · First-Ring Automation",
    href: "/services/ai-development",
    icon: PhoneCall,
    headline: "Answer every customer call and screen candidates automatically.",
    points: [
      "24/7 AI phone receptionist with live calendar booking",
      "Bilingual support & automated call quality scoring",
      "AI candidate matching & structured hiring pipelines",
    ],
  },
  {
    id: "growth",
    tab: "04 · Brand & SEO",
    title: "Brand Identity & Digital Growth",
    tag: "2–4 weeks · Compounding Inbound",
    href: "/services/seo",
    icon: TrendingUp,
    headline: "Look credible on day one and earn qualified organic traffic.",
    points: [
      "Logo, visual system & design guidelines",
      "High-intent service pages & conversion copywriting",
      "Analytics, tracking & continuous funnel optimization",
    ],
  },
] as const;

export function HeroSystemSwitcher() {
  const [activeId, setActiveId] =
    useState<(typeof HERO_CAPABILITIES)[number]["id"]>("websites");
  const reduce = useReducedMotion();
  const active =
    HERO_CAPABILITIES.find((c) => c.id === activeId) ?? HERO_CAPABILITIES[0];
  const Icon = active.icon;

  return (
    <div className="relative rounded-3xl p-[1px] shadow-[0_28px_70px_-32px_oklch(16%_0.02_250/0.25)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl motion-reduce:hidden"
      >
        <motion.div
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-[100%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_290deg,oklch(49%_0.19_258)_330deg,oklch(68%_0.14_190)_355deg,transparent_360deg)] opacity-75"
        />
      </div>
      <div className="relative rounded-[calc(1.5rem-1px)] border border-border/80 bg-bg/95 p-4 backdrop-blur-md xl:p-5">
        <div
          className="flex flex-wrap items-center gap-1.5 border-b border-border pb-3"
          role="tablist"
          aria-label="Core capabilities"
        >
          {HERO_CAPABILITIES.map((cap) => {
            const isSelected = cap.id === activeId;
            return (
              <button
                key={cap.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(cap.id)}
                className={cn(
                  "relative inline-flex min-h-11 items-center rounded-full px-3 font-mono text-[11px] font-medium transition-colors tabular-nums",
                  isSelected
                    ? "text-white"
                    : "text-ink-secondary hover:text-ink",
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="hero-cap-pill"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                    }}
                    className="absolute inset-0 rounded-full bg-ink"
                  />
                )}
                <span className="relative z-10">{cap.tab}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-3 min-h-[13rem] rounded-2xl border border-border bg-bg-soft p-4 xl:mt-4 xl:min-h-[15.5rem] xl:p-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: reduce ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-accent">
                  <Icon className="h-4 w-4" />
                  {active.title}
                </span>
                <span className="rounded-full bg-bg px-2.5 py-0.5 font-mono text-[10px] text-ink-muted">
                  Vedasynk Scope
                </span>
              </div>

              <p className="mt-3 text-base font-semibold leading-snug text-ink xl:text-lg">
                {active.headline}
              </p>

              <ul className="mt-3.5 space-y-2 xl:mt-4 xl:space-y-2.5">
                {active.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-secondary md:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3 px-1 xl:mt-4">
          <p className="font-mono text-[11px] text-ink-muted tabular-nums">
            {active.tag}
          </p>
          <Link
            href={active.href}
            className="inline-flex min-h-11 shrink-0 items-center gap-1 rounded-full border border-border bg-bg-soft px-3.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Explore service
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
