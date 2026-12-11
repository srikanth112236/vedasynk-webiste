"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { StickyTimeline } from "@/components/sections/sticky-timeline";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  PROCESS_STEPS,
  DELIVERY_SECTION,
  ENGAGE_SECTION,
} from "@/content/home";

const PROCESS_TABS = [
  {
    id: "process",
    label: "01 · Process",
    eyebrow: "Process",
    title: "How we take ideas to production",
    description:
      "A transparent cadence from discovery through launch—so founders always know what ships next, why it matters, and how it supports growth.",
    ctaLabel: "See the full process",
    ctaHref: "/process",
    items: PROCESS_STEPS,
  },
  {
    id: "delivery",
    label: "02 · Delivery",
    eyebrow: DELIVERY_SECTION.eyebrow,
    title: DELIVERY_SECTION.title,
    description: DELIVERY_SECTION.description,
    ctaLabel: DELIVERY_SECTION.ctaLabel,
    ctaHref: DELIVERY_SECTION.ctaHref,
    items: [...DELIVERY_SECTION.items],
  },
  {
    id: "engage",
    label: "03 · Engagement",
    eyebrow: ENGAGE_SECTION.eyebrow,
    title: ENGAGE_SECTION.title,
    description: ENGAGE_SECTION.description,
    ctaLabel: ENGAGE_SECTION.ctaLabel,
    ctaHref: ENGAGE_SECTION.ctaHref,
    items: [...ENGAGE_SECTION.items],
  },
] as const;

export function StickyProcessTabs() {
  const [activeId, setActiveId] = useState<(typeof PROCESS_TABS)[number]["id"]>("process");
  const active = PROCESS_TABS.find((t) => t.id === activeId) ?? PROCESS_TABS[0];
  const beamRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: beamRef,
    offset: ["start 80%", "end 45%"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="bg-bg-soft py-20 md:py-24">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
              {active.eyebrow}
            </p>
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              {active.title}
            </h2>
            <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-ink-secondary">
              {active.description}
            </p>

            <div
              className="mt-8 flex flex-wrap gap-2"
              role="tablist"
              aria-label="Delivery methodology"
            >
              {PROCESS_TABS.map((tab) => {
                const isSelected = tab.id === activeId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(tab.id)}
                    className={cn(
                      "inline-flex min-h-11 items-center rounded-full border px-4 font-mono text-xs font-medium transition-colors tabular-nums",
                      isSelected
                        ? "border-accent bg-accent text-white"
                        : "border-border bg-bg text-ink-secondary hover:border-ink/30 hover:text-ink",
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-8">
              <Button asChild variant="outline">
                <Link href={active.ctaHref}>
                  {active.ctaLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          <div ref={beamRef} className="relative pl-7 md:pl-9">
            <div
              aria-hidden
              className="absolute bottom-3 left-2 top-3 w-px bg-border"
            >
              <motion.div
                style={reduce ? undefined : { scaleY }}
                className="h-full w-full origin-top bg-gradient-to-b from-accent via-accent to-[#0d9488]"
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4"
              >
                {active.items.map((item, i) => {
                  const external = "href" in item && item.href?.startsWith("http");
                  return (
                    <div
                      key={`${active.id}-${item.title}`}
                      className="relative rounded-2xl border border-border bg-bg p-6 transition-colors hover:border-accent/40 md:p-7"
                    >
                      <span
                        aria-hidden
                        className="absolute -left-[1.68rem] top-7 h-2.5 w-2.5 rounded-full border-2 border-accent bg-bg md:-left-[2.18rem]"
                      />
                      <span className="font-mono text-xs text-accent tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                        {item.description}
                      </p>
                      {"href" in item && item.href && "linkLabel" in item && item.linkLabel && (
                        <div className="mt-3">
                          {external ? (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                            >
                              {item.linkLabel}
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          ) : (
                            <Link
                              href={item.href}
                              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                            >
                              {item.linkLabel}
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StickyProcess() {
  return (
    <StickyTimeline
      eyebrow="Process"
      title="How we take ideas to production"
      description="A transparent cadence from discovery through launch—so founders always know what ships next, why it matters, and how it supports growth and search visibility."
      ctaLabel="See the full process"
      ctaHref="/process"
      items={PROCESS_STEPS}
      tone="soft"
    />
  );
}

export function StickyDelivery() {
  return (
    <StickyTimeline
      eyebrow={DELIVERY_SECTION.eyebrow}
      title={DELIVERY_SECTION.title}
      description={DELIVERY_SECTION.description}
      ctaLabel={DELIVERY_SECTION.ctaLabel}
      ctaHref={DELIVERY_SECTION.ctaHref}
      items={[...DELIVERY_SECTION.items]}
      tone="white"
    />
  );
}

export function StickyEngage() {
  return (
    <StickyTimeline
      eyebrow={ENGAGE_SECTION.eyebrow}
      title={ENGAGE_SECTION.title}
      description={ENGAGE_SECTION.description}
      ctaLabel={ENGAGE_SECTION.ctaLabel}
      ctaHref={ENGAGE_SECTION.ctaHref}
      items={[...ENGAGE_SECTION.items]}
      tone="soft"
    />
  );
}
