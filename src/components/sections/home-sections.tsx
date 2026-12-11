"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import {
  Reveal,
  FadeInStagger,
  FadeItem,
} from "@/components/motion/reveal";
import { MagneticWrapper } from "@/components/motion/magnetic";
import { PRIMARY_SERVICES } from "@/content/services";
import { TRUST_ITEMS, WHY_POINTS, HOME_FAQS, TECH_STACK_GROUPS } from "@/content/home";
import { PROJECTS } from "@/content/portfolio";
import { INDUSTRIES } from "@/content/industries";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/sections/section-heading";
import { FinalCta } from "@/components/sections/final-cta";
import { FOUNDER } from "@/lib/constants";
import { STEYZI, STEYZI_OWNER_FEATURES, STEYZI_FUTURE } from "@/content/steyzi";
import { OpenLeadButton } from "@/components/forms/open-lead-button";
import { Logo } from "@/components/layout/logo";
import {
  HvacControlRoomFrame,
  ProjectPreviewFrame,
} from "@/components/sections/project-preview-frame";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { ScrollTiltFrame } from "@/components/motion/scroll-tilt-frame";

gsap.registerPlugin(ScrollTrigger);

export function TrustMarquee() {
  const items = [...TRUST_ITEMS, ...TRUST_ITEMS];
  return (
    <section className="overflow-hidden border-y border-border bg-bg py-5">
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg to-transparent" />
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap will-change-transform">
          {items.map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="inline-flex items-center gap-10 text-sm text-ink-secondary"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent/70" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

const SERVICE_META = [
  "4–8 wks · Custom Websites",
  "8–14 wks · Business Software",
  "6–12 wks · iOS & Android",
  "3–6 wks · Product & UX",
  "2–4 wks · Brand Identity",
  "2–3 wks · Visual Creative",
] as const;

export function ServicesPreview() {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-service-row]",
        { y: 24, opacity: 0.4 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top 82%",
            end: "center 45%",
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
        <Reveal>
          <SectionHeading
            eyebrow="Services"
            title="Software, design, and growth under one roof"
            description="Custom website development, mobile apps, UI/UX, branding, SEO, and digital marketing—scoped so Bangalore startups and global teams ship without losing quality."
          />
        </Reveal>

        <div className="mt-12 divide-y divide-border border-y border-border">
          {PRIMARY_SERVICES.map((service, i) => (
            <div key={service.slug} data-service-row>
              <Link
                href={`/services/${service.slug}`}
                className="group grid grid-cols-1 items-center gap-4 py-6 transition-colors md:grid-cols-[4.5rem_1fr_auto_auto] md:gap-8 md:py-8"
              >
                <span className="font-mono text-sm text-ink-muted transition-colors group-hover:text-accent tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-ink transition-colors group-hover:text-accent md:text-3xl">
                    {service.shortTitle}
                  </h3>
                  <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-ink-secondary md:text-base">
                    {service.heroSubhead}
                  </p>
                </div>
                <span className="hidden rounded-full border border-border bg-bg-soft px-3 py-1 font-mono text-[11px] text-ink-muted transition-colors group-hover:border-accent/40 group-hover:text-accent lg:inline-flex">
                  {SERVICE_META[i % SERVICE_META.length]}
                </span>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-ink transition-all group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <MagneticWrapper strength={0.2}>
            <Button asChild variant="outline" size="lg">
              <Link href="/services">
                View all 16 services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </MagneticWrapper>
        </div>
      </div>
    </section>
  );
}

const DELIVERY_PILLARS = [
  {
    code: "01",
    span: "lg:col-span-7",
    title: "All-in-One Business Operations Platforms",
    description:
      "Replace five separate subscriptions with one system: your public website, lead pipeline, staff scheduling, quotes, invoices, and payroll—proven by our HVAC Platform and Steyzi.",
    href: "/portfolio/hvac-operations-platform",
    proof: "25 screens · 1 login · 0 spreadsheets",
    nodes: ["Enquiry", "Schedule", "Quote", "Invoice", "Paid"],
  },
  {
    code: "02",
    span: "lg:col-span-5",
    title: "24/7 AI Voice & Hiring Automation",
    description:
      "Never miss a customer call or waste hours screening resumes. Our AI receptionists answer on the first ring and book appointments (VedaVoice), while AI matching ranks top job candidates.",
    href: "/portfolio/vedavoice-ai-receptionist",
    proof: "First-ring answer · Bilingual EN/ES",
    nodes: ["Call Rings", "AI Answers", "Booked"],
  },
  {
    code: "03",
    span: "lg:col-span-5",
    title: "Trusted B2B Networks & Industry Portals",
    description:
      "High-trust platforms where companies verify identity, share private NDAs in Deal Rooms (MESHVI), or hire credential-checked clinical specialists (MedStaff Global).",
    href: "/portfolio/meshvi-b2b-deal-network",
    proof: "Verified companies · Zero cold spam",
    nodes: ["Buyer Intent", "Verified", "Deal Room"],
  },
  {
    code: "04",
    span: "lg:col-span-7",
    title: "Online Stores, Brand & Search Growth",
    description:
      "Fast mobile storefronts, clear brand identity, and Google SEO + AI search (AEO/GEO) content built to attract buyers and turn visits into revenue (Mentoos).",
    href: "/portfolio/mentoos-d2c-apparel",
    proof: "SEO + AEO ready · Fast checkout",
    nodes: ["Search & AI", "Storefront", "Checkout", "Repeat"],
  },
] as const;

export function SolutionsPreview() {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      gsap.fromTo(
        "[data-bento-wide]",
        { y: 28 },
        {
          y: -12,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
      gsap.fromTo(
        "[data-bento-narrow]",
        { y: 48 },
        {
          y: -6,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-y border-border bg-bg-soft py-20 text-ink md:py-24"
    >
      <div className="container-page relative">
        <Reveal>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
            What we deliver
          </p>
          <h2 className="max-w-2xl text-balance text-3xl font-semibold tracking-tight text-ink md:text-4xl">
            One engineering team. Four proven system architectures.
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-secondary">
            Every capability we pitch is backed by live production software—not
            slideware or generic templates.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          {DELIVERY_PILLARS.map((pillar) => {
            const isWide = pillar.span === "lg:col-span-7";
            return (
              <div
                key={pillar.code}
                {...(isWide ? { "data-bento-wide": true } : { "data-bento-narrow": true })}
                className={pillar.span}
              >
                <SpotlightCard className="h-full rounded-2xl border border-border bg-bg transition-colors hover:border-accent/40">
                  <Link
                    href={pillar.href}
                    className="flex h-full flex-col p-7 md:p-9"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="font-mono text-xs text-ink-muted tabular-nums">
                        {pillar.code}
                      </span>
                      <span className="rounded-full border border-border bg-bg-soft px-3 py-0.5 font-mono text-[11px] font-medium text-accent">
                        {pillar.proof}
                      </span>
                    </div>
                    <h3 className="mt-4 text-2xl font-semibold tracking-tight text-ink group-hover:text-accent">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-secondary">
                      {pillar.description}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-1.5 border-t border-border pt-5">
                      {pillar.nodes.map((node, idx) => (
                        <span key={node} className="inline-flex items-center gap-1.5">
                          <span className="rounded-md border border-border bg-bg-soft px-2.5 py-1 font-mono text-[10px] text-ink">
                            {node}
                          </span>
                          {idx < pillar.nodes.length - 1 && (
                            <span className="font-mono text-[10px] text-accent">
                              →
                            </span>
                          )}
                        </span>
                      ))}
                    </div>

                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink">
                      See live case study
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </SpotlightCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function WhySection() {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      gsap.fromTo(
        "[data-why-left]",
        { y: 24 },
        {
          y: -14,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
      gsap.fromTo(
        "[data-why-right]",
        { y: 42 },
        {
          y: -4,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={ref} className="bg-bg py-20 md:py-24">
      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div data-why-left>
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-accent">
              Why Vedasynk
            </p>
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Senior craft. Honest scope. Measurable progress.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-secondary">
              A young Bangalore software studio—about nine months old—led by
              people with six years of shipping websites, apps, brands, and
              campaigns. You get founder-level attention without agency bloat,
              and content structured to help you rank and convert.
            </p>

            <div className="mt-10 space-y-6 border-t border-border pt-8">
              <div>
                <p className="font-display text-2xl text-ink">{FOUNDER.srikan.name}</p>
                <p className="mt-1 text-sm text-ink-muted">{FOUNDER.srikan.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {FOUNDER.srikan.bio}
                </p>
              </div>
              <div>
                <p className="font-display text-2xl text-ink">
                  {FOUNDER.manikaysm.name}
                </p>
                <p className="mt-1 text-sm text-ink-muted">
                  {FOUNDER.manikaysm.role}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {FOUNDER.manikaysm.bio}
                </p>
              </div>
            </div>
          </div>

          <div data-why-right className="grid gap-5 sm:grid-cols-2">
            {WHY_POINTS.map((point) => (
              <div key={point.title}>
                <div className="h-full rounded-2xl border border-border bg-bg-soft p-6 transition-shadow hover:shadow-[0_20px_50px_-30px_oklch(49%_0.19_258/0.25)]">
                  <h3 className="text-lg font-semibold text-ink">{point.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {point.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function IndustriesPreview() {
  const ref = useRef<HTMLElement>(null);
  const half = Math.ceil(INDUSTRIES.length / 2);
  const rowOne = INDUSTRIES.slice(0, half);
  const rowTwo = INDUSTRIES.slice(half);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-ind-reveal]",
        { y: 24, opacity: 0.45 },
        {
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top 86%",
            end: "top 48%",
            scrub: true,
          },
        },
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="overflow-hidden bg-bg py-20 md:py-24">
      <div data-ind-reveal className="container-page">
        <SectionHeading
          eyebrow="Industries"
          title="Industry software and digital systems that fit real workflows"
          description="Healthcare, education, real estate, retail, finance, logistics, SaaS, startups, and more—so your product and marketing match how buyers in that market decide."
        />
      </div>

      <div className="relative mt-12 space-y-3">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-bg to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-bg to-transparent" />
        <div className="flex w-max animate-marquee-slow gap-3 px-4 will-change-transform">
          {[...rowOne, ...rowOne, ...rowOne, ...rowOne].map((ind, i) => (
            <Link
              key={`r1-${ind.slug}-${i}`}
              href={`/industries/${ind.slug}`}
              className="inline-flex min-h-11 items-center rounded-full border border-border bg-bg px-5 py-2.5 text-sm text-ink-secondary transition-all hover:border-accent hover:bg-accent-soft hover:text-accent"
            >
              {ind.title}
            </Link>
          ))}
        </div>
        <div className="flex w-max animate-marquee-slow-reverse gap-3 px-4 will-change-transform">
          {[...rowTwo, ...rowTwo, ...rowTwo, ...rowTwo].map((ind, i) => (
            <Link
              key={`r2-${ind.slug}-${i}`}
              href={`/industries/${ind.slug}`}
              className="inline-flex min-h-11 items-center rounded-full border border-border bg-bg-soft px-5 py-2.5 text-sm text-ink-secondary transition-all hover:border-accent hover:bg-accent-soft hover:text-accent"
            >
              {ind.title}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const PORTFOLIO_SPANS = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-7",
  "lg:col-span-5",
] as const;

export function PortfolioPreview() {
  return (
    <section className="bg-bg-soft py-20 md:py-24">
      <div className="container-page">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Live portfolio"
              title="Shipped platforms & client systems"
              description="Real production software, AI agents, vertical SaaS, and D2C storefronts built by Vedasynk."
            />
            <MagneticWrapper strength={0.2}>
              <Button asChild variant="outline">
                <Link href="/portfolio">View all 7 projects</Link>
              </Button>
            </MagneticWrapper>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {PROJECTS.slice(0, 6).map((project, i) => {
            const span = PORTFOLIO_SPANS[i % PORTFOLIO_SPANS.length];
            const isWide = span === "lg:col-span-7";
            return (
              <Reveal key={project.slug} delay={i * 0.05} className={span}>
                <article className="group flex h-full flex-col">
                  <Link href={`/portfolio/${project.slug}`} className="block">
                    <div
                      className={`relative overflow-hidden rounded-2xl border border-border bg-surface-2 ${
                        isWide ? "aspect-[16/10]" : "aspect-[16/11]"
                      }`}
                    >
                      <ProjectPreviewFrame slug={project.slug} />
                      <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-end justify-between">
                        <span className="rounded-full border border-border bg-bg/90 px-3 py-1 font-mono text-xs font-medium text-ink backdrop-blur-sm tabular-nums">
                          {project.highlightMetric ?? project.year}
                        </span>
                        <span className="flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-ink text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                  <p className="mt-5 font-mono text-xs uppercase tracking-[0.18em] text-ink-muted tabular-nums">
                    {project.category} · {project.year}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink transition-colors group-hover:text-accent md:text-2xl">
                    <Link href={`/portfolio/${project.slug}`}>
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-secondary">
                    {project.summary}
                  </p>
                  <div className="mt-4 flex items-center gap-4 text-xs font-medium">
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="inline-flex min-h-11 items-center gap-1 text-ink transition-colors hover:text-accent"
                    >
                      Case study
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-1 rounded-full border border-border bg-bg px-3 py-1 font-mono text-[11px] text-ink-secondary transition-colors hover:border-accent hover:text-accent"
                      >
                        Live
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function TechPreview() {
  return (
    <section className="bg-bg py-24 md:py-28">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Technology"
            title="Modern stacks, pragmatic choices"
            description="We pick tools for maintainability, security, and speed—not hype."
          />
        </Reveal>
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {TECH_STACK_GROUPS.map((group, i) => (
            <Reveal key={group.name} delay={i * 0.06}>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink">
                  {group.name}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="border-b border-border/80 pb-2 text-sm text-ink-secondary"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-12">
          <Button asChild variant="outline">
            <Link href="/technology">Technology standards</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function FaqPreview() {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-faq-col]",
        { y: 24, opacity: 0.45 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top 85%",
            end: "top 45%",
            scrub: true,
          },
        },
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="bg-bg-soft py-20 md:py-24">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div data-faq-col>
          <SectionHeading
            eyebrow="FAQ"
            title="Questions founders ask first"
            description="Straight answers before you book a call."
          />
        </div>
        <div data-faq-col>
          <Accordion type="single" collapsible>
            {HOME_FAQS.map((faq, i) => (
              <AccordionItem key={faq.question} value={`item-${i}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

/** Home spotlight 1 — flagship product intro */
export function SteyziFlagshipPreview() {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      gsap.fromTo(
        "[data-steyzi-copy]",
        { y: 24 },
        {
          y: -14,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-b border-border bg-bg py-20 text-ink md:py-24"
    >
      <div className="container-page relative grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16">
        <div data-steyzi-copy>
          <div className="mb-4">
            <Logo variant="black" height={84} className="h-11" />
          </div>
          <p className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.22em] text-accent">
            Flagship SaaS · Built by Vedasynk
          </p>
          <h2 className="font-display text-4xl tracking-tight text-ink md:text-5xl lg:text-6xl">
            {STEYZI.name}
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-secondary">
            {STEYZI.tagline} Our own product for PG owners, hostel managers, and
            residents—proof of how Vedasynk plans, designs, and ships SaaS that
            operators actually use.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <MagneticWrapper>
              <Button asChild size="lg">
                <Link href="/steyzi">
                  Explore Steyzi
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </MagneticWrapper>
            <MagneticWrapper strength={0.25}>
              <OpenLeadButton
                size="lg"
                variant="outline"
                title="Ask about Steyzi or a custom SaaS"
                description="Tell us if you need Steyzi for your PG—or a product built like it."
              >
                Request a demo / brief
              </OpenLeadButton>
            </MagneticWrapper>
            <Button asChild size="lg" variant="ghost">
              <a href={STEYZI.url} target="_blank" rel="noopener noreferrer">
                steyzi.com
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
        <ScrollTiltFrame>
          <HvacControlRoomFrame />
        </ScrollTiltFrame>
      </div>
    </section>
  );
}

/** Home spotlight 2 — how Steyzi works + future ecosystem teaser */
export function SteyziDepthPreview() {
  return (
    <section className="bg-bg py-20 md:py-28">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Inside Steyzi"
            title="How we designed a stay OS—and where it goes next"
            description="From bed-level occupancy to future vendor collaborations and city experiences for students and residents."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STEYZI_OWNER_FEATURES.slice(0, 3).map((f, i) => (
            <Reveal key={f.title} delay={i * 0.05}>
              <article className="h-full rounded-2xl border border-border bg-bg-soft p-6">
                <h3 className="text-lg font-semibold text-ink">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {f.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {STEYZI_FUTURE.slice(0, 2).map((f, i) => (
            <Reveal key={f.title} delay={0.1 + i * 0.05}>
              <article className="rounded-2xl border border-accent/15 bg-[linear-gradient(135deg,#f7f9fc_0%,#eef3fb_100%)] p-6 md:p-7">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
                  Coming ecosystem
                </p>
                <h3 className="mt-3 text-xl font-semibold text-ink">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {f.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button asChild size="lg">
              <Link href="/steyzi">
                Full Steyzi showcase
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <p className="max-w-md text-sm text-ink-secondary">
              See planning, design for PGs/hostels, resident experience, roadmap,
              and how Steyzi growth feeds Vedasynk.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export { FinalCta };
