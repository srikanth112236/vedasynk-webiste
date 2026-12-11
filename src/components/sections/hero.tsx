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
      className="relative min-h-[100svh] overflow-hidden pt-16 min-[360px]:pt-20 md:pt-24"
      onMouseMove={(e) => {
        if (reduce) return;
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - rect.left);
        my.set(e.clientY - rect.top);
      }}
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--bg)_0%,var(--bg-soft)_65%,var(--surface-2)_100%)]" />
        <motion.div
          aria-hidden
          className="absolute inset-0 motion-reduce:hidden"
          style={{ background: spotlight }}
        />
        <div
          data-parallax="0.35"
          className="absolute inset-0 opacity-[0.28] [background-image:linear-gradient(rgba(10,10,11,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(10,10,11,0.035)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
        />
      </div>

      <div
        data-hero-fade
        className="container-page relative z-10 grid min-h-[calc(100svh-5rem)] items-center gap-6 pb-16 pt-2 min-[360px]:gap-10 md:min-h-[calc(100svh-6rem)] lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:pb-20"
      >
        <div data-parallax="-0.15" className="flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-bg/80 px-3 py-1.5 text-[11px] font-medium text-ink-secondary backdrop-blur-sm min-[360px]:px-3.5 min-[360px]:text-xs"
          >
            <span className="h-2 w-2 rounded-full bg-accent" />
            Accepting new product &amp; brand projects
          </motion.div>

          <div className="mt-5 hidden flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-ink-muted min-[360px]:flex">
            <span>Bangalore HQ</span>
            <span className="h-1 w-1 rounded-full bg-border" />
            <span>Global delivery</span>
            <span className="hidden h-1 w-1 rounded-full bg-border sm:inline-block" />
            <span className="hidden sm:inline">Est. 2025</span>
          </div>

          <TextReveal
            as="h1"
            text="Software, AI systems, and websites that grow your business."
            className="mt-5 max-w-2xl text-balance text-2xl font-semibold tracking-tight text-ink min-[360px]:text-3xl sm:text-4xl md:text-5xl lg:text-[2.75rem] lg:leading-[1.08] xl:text-[3.25rem] xl:leading-[1.06]"
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: reduce ? 0 : 0.35,
              duration: reduce ? 0 : 0.55,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-5 max-w-[54ch] text-sm leading-relaxed text-ink-secondary min-[360px]:text-[0.95rem] md:text-lg"
          >
            One senior team in Bangalore. We replace scattered spreadsheets,
            missed customer calls, and slow agencies with custom platforms built
            to rank, book, and convert.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: reduce ? 0 : 0.45,
              duration: reduce ? 0 : 0.5,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-6 flex flex-wrap items-center gap-4"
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
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: reduce ? 0 : 0.55,
              duration: reduce ? 0 : 0.5,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-7 hidden max-w-xl grid-cols-2 gap-4 border-t border-border pt-5 min-[360px]:grid sm:grid-cols-4 sm:gap-5 lg:mt-8"
          >
            {[
              { val: "07+", label: "Live platforms" },
              { val: "1 Login", label: "Whole business" },
              { val: "24/7", label: "AI call booking" },
              { val: "0", label: "Spreadsheets" },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="font-mono text-lg font-semibold tracking-tight text-ink tabular-nums md:text-xl xl:text-2xl">
                  {stat.val}
                </dt>
                <dd className="mt-1 text-[10px] uppercase tracking-[0.12em] text-ink-muted md:text-[11px] md:tracking-[0.14em]">
                  {stat.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          data-parallax="0.18"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: reduce ? 0 : 0.3,
            duration: reduce ? 0 : 0.6,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="hidden lg:block"
        >
          <HeroSystemSwitcher />
        </motion.div>
      </div>

      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: reduce ? 0 : 1.1, duration: reduce ? 0 : 0.6 }}
        className="absolute inset-x-0 bottom-5 z-10 hidden justify-center sm:flex"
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
