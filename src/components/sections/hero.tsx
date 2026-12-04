"use client";

import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { Button } from "@/components/ui/button";
import { MagneticWrapper } from "@/components/motion/magnetic";
import { TextReveal } from "@/components/motion/reveal";
import { useParallaxHero } from "@/components/motion/use-parallax-hero";
import { useLeadModal } from "@/components/forms/lead-modal";
import { HeroSystemSwitcher } from "@/components/sections/hero-system-switcher";

export function HeroSection() {
  const rootRef = useParallaxHero(true);
  const reduce = useReducedMotion();
  const { openLeadModal } = useLeadModal();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 40, damping: 20 });
  const springY = useSpring(my, { stiffness: 40, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${springX}px ${springY}px, rgba(11,87,208,0.16), transparent 55%)`;

  return (
    <section
      ref={rootRef}
      className="relative min-h-[100svh] overflow-hidden pt-24"
      onMouseMove={(e) => {
        if (reduce) return;
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - rect.left);
        my.set(e.clientY - rect.top);
      }}
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--bg)_0%,var(--bg-soft)_65%,var(--surface-2)_100%)]" />
        {!reduce && (
          <motion.div className="absolute inset-0" style={{ background: spotlight }} />
        )}
        <div
          data-parallax="0.35"
          className="absolute inset-0 opacity-[0.28] [background-image:linear-gradient(rgba(10,10,11,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(10,10,11,0.035)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
        />
      </div>

      <div
        data-hero-fade
        className="container-page relative z-10 grid min-h-[calc(100svh-6rem)] items-center gap-12 pb-24 pt-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:pb-28"
      >
        <div data-parallax="-0.15" className="flex flex-col justify-center">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-bg/80 px-3.5 py-1.5 text-xs font-medium text-ink-secondary backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-accent" />
            Accepting new product &amp; brand projects
          </motion.div>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-ink-muted">
            <span>Bangalore HQ</span>
            <span className="h-1 w-1 rounded-full bg-border" />
            <span>Global delivery</span>
            <span className="h-1 w-1 rounded-full bg-border" />
            <span>Est. 2025</span>
          </div>

          <TextReveal
            as="h1"
            text="Software, AI systems, and websites that grow your business."
            className="mt-6 max-w-2xl text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl md:text-5xl lg:text-[3.25rem] lg:leading-[1.06]"
          />

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-[54ch] text-base leading-relaxed text-ink-secondary md:text-lg"
          >
            One senior team in Bangalore. We replace scattered spreadsheets,
            missed customer calls, and slow agencies with custom platforms built
            to rank, book, and convert.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticWrapper>
              <Button
                size="lg"
                type="button"
                className="min-w-[11rem]"
                onClick={() =>
                  openLeadModal({
                    title: "Start a project with Vedasynk",
                    description:
                      "Tell us what you want to build—operations OS, AI agent, SaaS, or storefront.",
                  })
                }
              >
                Submit a brief
              </Button>
            </MagneticWrapper>
            <MagneticWrapper strength={0.25}>
              <Button asChild variant="outline" size="lg">
                <Link href="/portfolio">
                  Explore live work
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </MagneticWrapper>
          </motion.div>

          <motion.dl
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 grid max-w-xl grid-cols-2 gap-5 border-t border-border pt-6 sm:grid-cols-4"
          >
            {[
              { val: "07+", label: "Live platforms" },
              { val: "1 Login", label: "Whole business" },
              { val: "24/7", label: "AI call booking" },
              { val: "0", label: "Spreadsheets" },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="font-mono text-xl font-semibold tracking-tight text-ink tabular-nums md:text-2xl">
                  {stat.val}
                </dt>
                <dd className="mt-1 text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  {stat.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          data-parallax="0.18"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <HeroSystemSwitcher />
        </motion.div>
      </div>

      <motion.div
        aria-hidden
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="absolute inset-x-0 bottom-8 z-10 flex justify-center"
      >
        <div className="flex flex-col items-center gap-1 text-ink-muted">
          <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </div>
      </motion.div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg via-bg/70 to-transparent"
      />
    </section>
  );
}
