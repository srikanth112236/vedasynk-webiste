"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Activity,
  ArrowUpRight,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Database,
  Layers,
  Lock,
  Mic,
  PhoneCall,
  ShieldCheck,
  Workflow,
  Zap,
} from "lucide-react";
import { FinalCta } from "@/components/sections/final-cta";
import { Reveal } from "@/components/motion/reveal";
import { MagneticWrapper } from "@/components/motion/magnetic";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { JsonLd } from "@/components/seo/json-ld";
import { HubFaq } from "@/components/sections/hub-faq";
import { ORG_ID, articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import {
  PROJECTS,
  type CaseChapterVisual,
  type CaseStudy,
  type PortfolioProject,
} from "@/content/portfolio";
import { getService } from "@/content/services";
import { ProjectPreviewFrame } from "@/components/sections/project-preview-frame";

gsap.registerPlugin(ScrollTrigger);

const RICH_NAV = [
  { id: "overview", label: "Overview" },
  { id: "challenge", label: "Challenge" },
  { id: "build", label: "Build" },
  { id: "system", label: "System" },
  { id: "results", label: "Results" },
  { id: "faq", label: "FAQ" },
];

const LEGACY_NAV = [
  { id: "challenge", label: "Challenge" },
  { id: "solution", label: "Solution" },
  { id: "results", label: "Results" },
  { id: "faq", label: "FAQ" },
];

function legacyFaqs(project: PortfolioProject) {
  if (project.legacyFaqs?.length) return project.legacyFaqs;
  const serviceNames = project.services
    .map((slug) => getService(slug)?.shortTitle)
    .filter(Boolean);
  return [
    {
      question: `What did Vedasynk build for ${project.client}?`,
      answer: project.solution,
    },
    {
      question: "Which services and technologies were involved?",
      answer: `The engagement combined ${serviceNames.join(", ")} with ${project.tech.join(", ")}.`,
    },
    {
      question: "What changed after launch?",
      answer: project.results.join(" "),
    },
    {
      question: "Can we see a demo or discuss similar work?",
      answer: `${project.liveUrl ? "The live product is linked at the top of this page. " : ""}We can also walk through the build under NDA on a discovery call and map a scoped first phase for your team.`,
    },
  ];
}

export function PortfolioPage({ project }: { project: PortfolioProject }) {
  const cs = project.caseStudy;
  const services = project.services
    .map((slug) => getService(slug))
    .filter(Boolean);
  const related = PROJECTS.filter((p) => p.slug !== project.slug);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Portfolio", path: "/portfolio" },
            { name: project.title, path: `/portfolio/${project.slug}` },
          ]),
          articleSchema({
            title: cs?.seoTitle ?? project.title,
            description: cs?.seoDescription ?? project.summary,
            path: `/portfolio/${project.slug}`,
            datePublished: "2026-01-15",
            dateModified: "2026-12-10",
            category: project.category,
            image: "/og-default.png",
            keywords: [
              project.category,
              project.client,
              ...project.tech.slice(0, 4),
            ],
            about: [project.category, ...project.services],
          }),
          ...(project.slug === "vedavoice-ai-receptionist"
            ? [
                {
                  "@context": "https://schema.org",
                  "@type": "SoftwareApplication",
                  name: "VedaVoice",
                  applicationCategory: "BusinessApplication",
                  operatingSystem: "Web",
                  description: project.summary,
                  url: project.liveUrl,
                  featureList: [
                    "24/7 AI call answering",
                    "Google Calendar and Calendly booking",
                    "Bilingual English and Spanish calls",
                    "Live supervisor whisper and takeover",
                    "100-point automated call QA",
                  ],
                  provider: {
                    "@id": ORG_ID,
                  },
                  offers: {
                    "@type": "Offer",
                    availability: "https://schema.org/InStock",
                    url: "https://vedasynk.com/contact",
                  },
                },
              ]
            : []),
          ...(cs ? [faqSchema(cs.faqs)] : []),
        ]}
      />

      <CaseHero project={project} />
      <CaseBoard project={project} />
      <CaseNav items={cs ? RICH_NAV : LEGACY_NAV} />

      {cs ? (
        <>
          <Overview project={project} cs={cs} services={services} />
          <Challenge project={project} />
          <Chapters chapters={cs.chapters} />
          <System architecture={cs.architecture} />
          <CaseResults cs={cs} />
          <CaseFaq faqs={cs.faqs} />
        </>
      ) : (
        <LegacyBody project={project} services={services} />
      )}

      <RelatedProjectsCarousel projects={related} />

      <FinalCta
        title="Have a challenge like this?"
        description="Tell us about your product, operations, or brand goal. We’ll propose a scoped phase one with clear milestones."
      />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function CaseHero({ project }: { project: PortfolioProject }) {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-line]", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <header
      ref={rootRef}
      className="relative overflow-hidden bg-ink text-white"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_78%_-5%,rgba(31,95,216,0.35),transparent_62%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_40%_at_10%_100%,rgba(13,148,136,0.16),transparent_65%)]" />
        <div className="absolute inset-0 opacity-[0.14] [background-image:linear-gradient(rgba(255,255,255,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.16)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_50%_18%,black_22%,transparent_76%)]" />
      </div>

      <div className="container-page relative pb-16 pt-28 md:pb-24 md:pt-36">
        <nav aria-label="Breadcrumb" className="text-xs text-white/50">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="inline-flex min-h-11 items-center hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link
                href="/portfolio"
                className="inline-flex min-h-11 items-center hover:text-white"
              >
                Work
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li className="text-white/80">{project.client}</li>
          </ol>
        </nav>

        <p
          data-hero-line
          className="mt-6 text-xs font-medium uppercase tracking-[0.22em] text-accent-soft"
        >
          Case study · {project.category}
        </p>
        <h1
          data-hero-line
          className="mt-5 max-w-5xl text-balance font-display text-4xl tracking-tight md:text-6xl lg:text-7xl lg:leading-[1.02]"
        >
          {project.title}
        </h1>
        <p
          data-hero-line
          className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg"
        >
          {project.summary}
        </p>

        <div data-hero-line className="mt-8 flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <MagneticWrapper>
              <Button asChild size="lg" className="bg-white text-ink hover:bg-white/90">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit live product
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </Button>
            </MagneticWrapper>
          )}
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-white/25 text-white hover:border-white/60 hover:text-white"
          >
            <Link href="/contact#book">Start a similar project</Link>
          </Button>
        </div>

        <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/15 pt-6 text-sm">
          {[
            { label: "Client", value: project.client },
            { label: "Year", value: project.year },
            { label: "Scope", value: project.category },
            ...(project.caseStudy
              ? [{ label: "Updated", value: project.caseStudy.updated }]
              : []),
          ].map((item) => (
            <div key={item.label}>
              <dt className="text-[10px] uppercase tracking-[0.16em] text-white/40">
                {item.label}
              </dt>
              <dd className="mt-1 font-medium text-white/85">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}

function CaseBoard({ project }: { project: PortfolioProject }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = ref.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-hero-board]",
        { y: 18 },
        {
          y: -18,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        },
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="relative z-20 -mt-12 md:-mt-20">
      <div className="container-page pb-8 md:pb-10">
        <div
          data-hero-board
          className="rounded-[1.6rem] border border-white/15 bg-white/[0.05] p-1.5 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.55)] backdrop-blur"
        >
          <div className="overflow-hidden rounded-[1.35rem] bg-[#f7f5f0]">
            {project.caseStudy ? (
              <VedaVoiceBoard />
            ) : (
              <div className="aspect-[16/9] w-full">
                <ProjectPreviewFrame slug={project.slug} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function VedaVoiceBoard() {
  return (
    <div aria-hidden className="text-ink">
      <div className="flex items-center justify-between border-b border-border bg-bg px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#f0a09a]" />
          <span className="h-2 w-2 rounded-full bg-[#f0d29a]" />
          <span className="h-2 w-2 rounded-full bg-[#9ad6b4]" />
          <span className="ml-2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            VedaVoice Console
            <span className="hidden sm:inline"> · Live</span>
          </span>
        </div>
        <div className="hidden items-center gap-2 font-mono text-[10px] text-ink-muted sm:flex">
          <span className="whitespace-nowrap rounded-full bg-bg-soft px-2 py-0.5">EN / ES</span>
          <span className="whitespace-nowrap rounded-full bg-success/10 px-2 py-0.5 text-success">
            24/7
          </span>
        </div>
      </div>

      <div className="grid lg:grid-cols-[0.82fr_1.5fr_0.82fr]">
        <div className="hidden flex-col border-r border-border bg-bg-soft/60 p-4 lg:flex">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            Live calls
          </p>
          <div className="mt-3 space-y-2">
            {[
              { time: "11:28", name: "Dental consult", state: "Booked", tone: "success" },
              { time: "11:26", name: "HVAC emergency", state: "Transferred", tone: "accent" },
              { time: "11:24", name: "Salon colour", state: "Booked", tone: "success" },
              { time: "11:21", name: "Legal intake", state: "Qualified", tone: "muted" },
            ].map((call) => (
              <div
                key={call.time}
                className="rounded-xl border border-border bg-bg px-3 py-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium">{call.name}</span>
                  <span className="font-mono text-[10px] text-ink-muted">
                    {call.time}
                  </span>
                </div>
                <span
                  className={`mt-1 inline-flex items-center gap-1 font-mono text-[10px] ${
                    call.tone === "success"
                      ? "text-success"
                      : call.tone === "accent"
                        ? "text-accent"
                        : "text-ink-muted"
                  }`}
                >
                  <span className="h-1 w-1 rounded-full bg-current" />
                  {call.state}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-auto pt-4 font-mono text-[10px] text-ink-muted">
            Concurrent calls · no hold music
          </p>
        </div>

        <div className="p-4 md:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-accent text-white">
                <PhoneCall className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-xs font-semibold">Inbound · Dental consult</p>
                <p className="font-mono text-[10px] text-ink-muted">
                  00:12 · caller Rohan
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 font-mono text-[10px] text-success">
              <Zap className="h-3 w-3" />
              &lt;1.1s
            </span>
          </div>

          <div className="mt-3 flex h-8 items-center gap-[3px]" aria-hidden>
            {[38, 62, 44, 78, 52, 88, 60, 94, 48, 72, 56, 84, 40, 68, 46, 80, 54, 90, 58, 74, 42, 66, 50, 82].map(
              (h, i) => (
                <span
                  key={i}
                  className="w-full rounded-full bg-accent/35"
                  style={{ height: `${h}%` }}
                />
              ),
            )}
          </div>

          <div className="mt-3 space-y-2 text-[11px] leading-relaxed">
            <div className="max-w-[88%] rounded-2xl rounded-tl-md border border-border bg-bg-soft px-3 py-2">
              <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-ink-muted">
                Caller
              </p>
              <p className="mt-0.5 text-ink-secondary">
                Hi, do you have an opening for a dental consultation tomorrow
                morning?
              </p>
            </div>
            <div className="ml-auto max-w-[90%] rounded-2xl rounded-tr-md border border-accent/20 bg-accent-soft/60 px-3 py-2">
              <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-accent">
                VedaVoice
              </p>
              <p className="mt-0.5 text-ink">
                Yes — Dr. Nair has 10:30 and 11:30 tomorrow. Which works best?
              </p>
            </div>
            <div className="max-w-[82%] rounded-2xl rounded-tl-md border border-border bg-bg-soft px-3 py-2">
              <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-ink-muted">
                Caller
              </p>
              <p className="mt-0.5 text-ink-secondary">
                11:30, please. My name is Rohan.
              </p>
            </div>
            <div className="ml-auto max-w-[92%] rounded-2xl rounded-tr-md border border-accent/20 bg-accent-soft/60 px-3 py-2">
              <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-accent">
                VedaVoice
              </p>
              <p className="mt-0.5 text-ink">
                Booked for 11:30 AM tomorrow. I’ve sent the confirmation and a
                reschedule link by SMS.
              </p>
            </div>
          </div>

          <div className="mt-3 rounded-xl border border-success/30 bg-success/5 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
                <CalendarDays className="h-3.5 w-3.5 text-success" />
                Booked · Tue 11:30 AM · Dr. Nair
              </p>
              <span className="font-mono text-[10px] text-success">
                Slot held 00:08
              </span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5 font-mono text-[9px]">
              <span className="rounded-full bg-bg px-2 py-0.5 text-ink-secondary">
                Google Calendar synced
              </span>
              <span className="rounded-full bg-bg px-2 py-0.5 text-ink-secondary">
                SMS sent
              </span>
              <span className="rounded-full bg-bg px-2 py-0.5 text-ink-secondary">
                Double-booking guard
              </span>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border pt-3 lg:hidden">
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-success">
              <Activity className="h-3 w-3" />
              QA 98 / 100
            </span>
            <span className="font-mono text-[10px] text-ink-muted">
              Latency 99 · Sentiment 96 · Policy 100
            </span>
          </div>
        </div>

        <div className="hidden flex-col border-l border-border bg-bg-soft/60 p-4 lg:flex">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              Call QA
            </p>
            <span className="font-mono text-[10px] text-success">Passed</span>
          </div>
          <p className="mt-2 font-display text-4xl tracking-tight">
            98<span className="text-base text-ink-muted"> / 100</span>
          </p>
          <div className="mt-4 space-y-2.5">
            {[
              { label: "Latency", value: 99 },
              { label: "Sentiment", value: 96 },
              { label: "Policy", value: 100 },
            ].map((bar) => (
              <div key={bar.label}>
                <div className="flex items-center justify-between font-mono text-[9px] text-ink-muted">
                  <span>{bar.label}</span>
                  <span>{bar.value}</span>
                </div>
                <div className="mt-1 h-1 overflow-hidden rounded-full bg-border">
                  <span
                    className="block h-full rounded-full bg-success"
                    style={{ width: `${bar.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 border-t border-border pt-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              Supervisor
            </p>
            <div className="mt-2 space-y-1.5 text-[10px]">
              <div className="flex items-center justify-between rounded-lg border border-border bg-bg px-2.5 py-1.5">
                <span className="inline-flex items-center gap-1">
                  <Mic className="h-3 w-3 text-accent" />
                  Whisper
                </span>
                <span className="font-mono text-ink-muted">ready</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-border bg-bg px-2.5 py-1.5">
                <span className="inline-flex items-center gap-1">
                  <PhoneCall className="h-3 w-3 text-accent" />
                  Take over
                </span>
                <span className="font-mono text-ink-muted">1 click</span>
              </div>
            </div>
          </div>

          <p className="mt-auto pt-4 font-mono text-[9px] text-ink-muted">
            Transcript saved · PII redacted
          </p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Sticky chapter navigation                                           */
/* ------------------------------------------------------------------ */

function CaseNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav
      aria-label="Case study sections"
      className="sticky top-16 z-30 border-b border-border bg-bg/90 backdrop-blur-md md:top-[4.25rem]"
    >
      <div className="container-page">
        <ul className="flex gap-1 overflow-x-auto py-1.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((item) => (
            <li key={item.id} className="shrink-0">
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
                className={`inline-flex min-h-11 items-center rounded-full px-3.5 text-xs font-medium transition-colors md:text-sm ${
                  active === item.id
                    ? "bg-ink text-white"
                    : "text-ink-secondary hover:bg-bg-soft hover:text-ink"
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Overview — answer-first block for AEO / GEO                         */
/* ------------------------------------------------------------------ */

function Overview({
  project,
  cs,
  services,
}: {
  project: PortfolioProject;
  cs: CaseStudy;
  services: ReturnType<typeof getService>[];
}) {
  return (
    <section
      id="overview"
      className="scroll-mt-32 bg-bg pb-16 pt-12 md:scroll-mt-36 md:pb-24 md:pt-16"
    >
      <div className="container-page">
        <div className="grid gap-4 border-y border-border py-6 sm:grid-cols-2 lg:grid-cols-4">
          {cs.stats.map((stat) => (
            <div key={stat.label} className="px-1 py-2">
              <p className="font-display text-3xl tracking-tight text-ink md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.14em] text-ink-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              In short
            </p>
            <h2 className="mt-3 max-w-3xl font-display text-3xl tracking-tight text-ink md:text-5xl">
              What {project.title.split("—")[0].trim()} does
            </h2>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-secondary">
              {project.solution}
            </p>
            <ul className="mt-8 space-y-4">
              {cs.inShort.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-relaxed text-ink-secondary">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-xs text-ink-muted">
              Last updated {cs.updated} · Figures and architecture from the live build.
            </p>
            <p className="mt-1.5 text-xs text-ink-muted">
              Written by the Vedasynk product team · Reviewed by{" "}
              <Link
                href="/about"
                className="font-medium text-ink-secondary underline decoration-border underline-offset-4 hover:text-accent"
              >
                Srikanth, Founder &amp; CEO
              </Link>
            </p>
          </div>

          <aside className="h-fit rounded-2xl border border-border bg-bg-soft p-6 md:p-7">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
              At a glance
            </p>
            <dl className="mt-5 space-y-4">
              {cs.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-ink">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 border-t border-border pt-5">
              <p className="text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                Services
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {services.map(
                  (service) =>
                    service && (
                      <li key={service.slug}>
                        <Link
                          href={`/services/${service.slug}`}
                          className="inline-flex min-h-11 items-center rounded-full border border-border bg-bg px-3 text-xs text-ink-secondary transition-colors hover:border-accent hover:text-accent"
                        >
                          {service.shortTitle}
                        </Link>
                      </li>
                    ),
                )}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Challenge                                                           */
/* ------------------------------------------------------------------ */

function Challenge({ project }: { project: PortfolioProject }) {
  return (
    <section
      id="challenge"
      className="scroll-mt-32 border-y border-border bg-bg-soft py-16 md:scroll-mt-36 md:py-28"
    >
      <div className="container-page">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
          Challenge
        </p>
        <h2 className="mt-4 max-w-4xl font-display text-3xl leading-[1.08] tracking-tight text-ink md:text-6xl">
          Every missed call is a customer who called your competitor next.
        </h2>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="max-w-2xl text-base leading-relaxed text-ink-secondary md:text-lg">
              {project.challenge}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary">
              Most callers do not leave a voicemail. They dial the next provider.
              For a clinic, a salon, or a home-service team, the loss is invisible:
              no busy signal, no complaint, just a booking that never appears.
            </p>
          </div>

          <div className="grid gap-3">
            <div className="rounded-2xl border border-border bg-bg p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                Without a front desk
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-ink-secondary">
                <li className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-muted" />
                  Calls after hours ring out to voicemail.
                </li>
                <li className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-muted" />
                  Peak-hour callers wait, then hang up.
                </li>
                <li className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-muted" />
                  Notes, calendar slots, and CRM records drift apart.
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-accent/30 bg-accent-soft/50 p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                With VedaVoice
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-ink">
                <li className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  Every call answered on the first ring, 24/7.
                </li>
                <li className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  The slot is held and booked before the call ends.
                </li>
                <li className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  One record for the call, the calendar, and the CRM.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Build chapters                                                      */
/* ------------------------------------------------------------------ */

function Chapters({
  chapters,
}: {
  chapters: CaseStudy["chapters"];
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-chapter-visual]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28 },
          {
            y: -28,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          },
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div id="build" ref={rootRef} className="scroll-mt-32 md:scroll-mt-36">
      {chapters.map((chapter, index) => (
        <section
          key={chapter.id}
          id={chapter.id}
          className={`scroll-mt-32 border-b border-border py-16 md:scroll-mt-36 md:py-24 ${
            index % 2 === 0 ? "bg-bg" : "bg-bg-soft"
          }`}
        >
          <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className={index % 2 === 0 ? "" : "lg:order-2"}>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
                {chapter.kicker}
              </p>
              <h2 className="mt-3 max-w-xl font-display text-3xl tracking-tight text-ink md:text-4xl">
                {chapter.title}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-secondary md:text-lg">
                {chapter.body}
              </p>
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {chapter.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-2 text-sm leading-relaxed text-ink-secondary"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              data-chapter-visual
              className={index % 2 === 0 ? "" : "lg:order-1"}
            >
              <ChapterVisual kind={chapter.visual} />
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

function ChapterVisual({ kind }: { kind: CaseChapterVisual }) {
  return (
    <div
      aria-hidden
      className="rounded-3xl border border-border bg-bg p-2 shadow-[0_28px_80px_-42px_oklch(16%_0.02_250/0.35)]"
    >
      <div className="overflow-hidden rounded-[1.35rem] border border-border/70 bg-bg-soft">
        <div className="flex items-center justify-between border-b border-border bg-bg px-4 py-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            {kind === "call" && "Live call"}
            {kind === "grounding" && "Knowledge check"}
            {kind === "booking" && "Calendar"}
            {kind === "supervisor" && "Supervisor console"}
            {kind === "onboarding" && "Onboarding"}
          </span>
          <span className="flex items-center gap-1 font-mono text-[10px] text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            live
          </span>
        </div>
        <div className="p-4 md:p-5">
          {kind === "call" && <CallVisual />}
          {kind === "grounding" && <GroundingVisual />}
          {kind === "booking" && <BookingVisual />}
          {kind === "supervisor" && <SupervisorVisual />}
          {kind === "onboarding" && <OnboardingVisual />}
        </div>
      </div>
    </div>
  );
}

function CallVisual() {
  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent text-white">
            <PhoneCall className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-semibold text-ink">Inbound · +1 (415) ••• 2048</p>
            <p className="font-mono text-[10px] text-ink-muted">SIP · LiveKit media room</p>
          </div>
        </div>
        <span className="rounded-full bg-success/10 px-2 py-0.5 font-mono text-[10px] text-success">
          &lt;1.1s
        </span>
      </div>
      <div className="mt-4 flex h-10 items-center gap-[3px]">
        {[40, 64, 48, 82, 56, 90, 62, 96, 50, 74, 58, 86, 44, 70, 48, 84, 54, 92, 60, 76].map(
          (h, i) => (
            <span
              key={i}
              className="w-full rounded-full bg-accent/35"
              style={{ height: `${h}%` }}
            />
          ),
        )}
      </div>
      <div className="mt-4 space-y-2 text-[11px] leading-relaxed">
        <div className="max-w-[86%] rounded-2xl rounded-tl-md border border-border bg-bg px-3 py-2">
          <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-ink-muted">
            Caller
          </p>
          <p className="mt-0.5 text-ink-secondary">
            My water heater is leaking. Can someone come today?
          </p>
        </div>
        <div className="ml-auto max-w-[90%] rounded-2xl rounded-tr-md border border-accent/20 bg-accent-soft/60 px-3 py-2">
          <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-accent">
            VedaVoice
          </p>
          <p className="mt-0.5 text-ink">
            Yes — I can hold 2:30 PM today for a technician. May I confirm your
            address and callback number?
          </p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5 font-mono text-[9px] text-ink-secondary">
        <span className="rounded-full bg-bg px-2 py-0.5">Noise cancellation</span>
        <span className="rounded-full bg-bg px-2 py-0.5">Semantic turn detection</span>
        <span className="rounded-full bg-bg px-2 py-0.5">Concurrent calls</span>
      </div>
    </div>
  );
}

function GroundingVisual() {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
        Caller question
      </p>
      <p className="mt-2 rounded-xl border border-border bg-bg px-3 py-2.5 text-xs font-medium text-ink">
        “Do you repair tankless water heaters, and what is the diagnostic fee?”
      </p>

      <div className="mt-4 space-y-2">
        {[
          { source: "Price list · 2026", confidence: 98 },
          { source: "Service area · ZIP 94110", confidence: 100 },
          { source: "Warranty terms · v3", confidence: 94 },
        ].map((row) => (
          <div
            key={row.source}
            className="flex items-center justify-between gap-3 rounded-lg border border-border bg-bg px-3 py-2"
          >
            <span className="text-[11px] text-ink-secondary">{row.source}</span>
            <span className="flex items-center gap-2">
              <span className="h-1 w-16 overflow-hidden rounded-full bg-border">
                <span
                  className="block h-full rounded-full bg-success"
                  style={{ width: `${row.confidence}%` }}
                />
              </span>
              <span className="font-mono text-[9px] text-ink-muted">
                {row.confidence}
              </span>
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-success/30 bg-success/5 px-3 py-2.5">
        <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-success">
          Grounded answer
        </p>
        <p className="mt-1 text-xs text-ink">
          Yes — we service tankless units. The diagnostic fee is $89 and is
          credited toward the repair.
        </p>
      </div>
      <p className="mt-3 font-mono text-[9px] text-ink-muted">
        3 approved sources · unsupported answers escalate
      </p>
    </div>
  );
}

function BookingVisual() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-ink">Week of 12 May</p>
        <span className="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[9px] text-accent">
          Slot held 00:08
        </span>
      </div>
      <div className="mt-3 grid grid-cols-5 gap-1.5 text-center font-mono text-[9px] text-ink-muted">
        {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d) => (
          <span key={d}>{d}</span>
        ))}
        {[0, 1, 2, 3, 4].map((col) => (
          <div key={col} className="space-y-1.5">
            {["9:00", "10:30", "11:30", "14:30"].map((time) => {
              const booked = col === 1 && time === "11:30";
              const held = col === 1 && time === "10:30";
              return (
                <div
                  key={time}
                  className={`rounded-md border px-1 py-1.5 text-[8px] ${
                    booked
                      ? "border-success bg-success/10 font-semibold text-success"
                      : held
                        ? "border-accent/40 bg-accent-soft/50 text-accent"
                        : "border-border bg-bg text-ink-muted"
                  }`}
                >
                  {time}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-xl border border-success/30 bg-success/5 px-3 py-2.5">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-ink">
          <CalendarDays className="h-3.5 w-3.5 text-success" />
          Booked · Tue 11:30 AM · Dr. Nair
        </p>
        <p className="mt-1 font-mono text-[9px] text-ink-muted">
          Google Calendar synced · confirmation + reschedule link sent by SMS
        </p>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[9px] text-ink-secondary">
        <span className="rounded-full bg-bg px-2 py-0.5">Double-booking guard</span>
        <span className="rounded-full bg-bg px-2 py-0.5">Google Meet</span>
        <span className="rounded-full bg-bg px-2 py-0.5">1-tap reschedule</span>
      </div>
    </div>
  );
}

function SupervisorVisual() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-ink">Call · Rohan M.</p>
        <span className="rounded-full bg-success/10 px-2 py-0.5 font-mono text-[9px] text-success">
          QA 98
        </span>
      </div>
      <div className="mt-3 space-y-2 text-[11px] leading-relaxed">
        <div className="rounded-xl border border-border bg-bg px-3 py-2">
          <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-ink-muted">
            Caller
          </p>
          <p className="mt-0.5 text-ink-secondary">
            Can you do tomorrow after 4? I need to pick up my son first.
          </p>
        </div>
        <div className="rounded-xl border border-accent/20 bg-accent-soft/60 px-3 py-2">
          <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-accent">
            VedaVoice
          </p>
          <p className="mt-0.5 text-ink">
            We have 4:30 and 5:15 tomorrow. The 5:15 gives you more time.
          </p>
        </div>
      </div>
      <div className="mt-3 rounded-xl border border-border bg-bg px-3 py-2">
        <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-ink-muted">
          Whisper to agent
        </p>
        <p className="mt-1 text-[11px] text-ink">
          Offer the 5:15 slot and confirm the address.
        </p>
      </div>
      <div className="mt-3 flex gap-2">
        <span className="inline-flex min-h-9 flex-1 items-center justify-center gap-1 rounded-lg bg-ink px-3 text-[10px] font-medium text-white">
          <Mic className="h-3 w-3" />
          Whisper
        </span>
        <span className="inline-flex min-h-9 flex-1 items-center justify-center gap-1 rounded-lg border border-border bg-bg px-3 text-[10px] font-medium text-ink">
          <PhoneCall className="h-3 w-3" />
          Take over
        </span>
      </div>
      <p className="mt-3 font-mono text-[9px] text-ink-muted">
        Transcript + recording + QA saved to the call record
      </p>
    </div>
  );
}

function OnboardingVisual() {
  const steps = [
    { label: "Workspace & number", done: true },
    { label: "Industry pack & persona", done: true },
    { label: "Knowledge base", done: true },
    { label: "Calendar & CRM", done: false },
    { label: "Browser or phone test", done: false },
  ];
  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-ink">New tenant</p>
        <span className="font-mono text-[9px] text-ink-muted">3 / 5 complete</span>
      </div>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-border">
        <span className="block h-full w-3/5 rounded-full bg-accent" />
      </div>
      <ul className="mt-4 space-y-2">
        {steps.map((step, i) => (
          <li
            key={step.label}
            className="flex items-center gap-2.5 rounded-lg border border-border bg-bg px-3 py-2"
          >
            <span
              className={`inline-flex h-5 w-5 items-center justify-center rounded-full font-mono text-[9px] ${
                step.done
                  ? "bg-success/15 text-success"
                  : "bg-bg-soft text-ink-muted"
              }`}
            >
              {step.done ? <Check className="h-3 w-3" /> : i + 1}
            </span>
            <span className="text-[11px] text-ink-secondary">{step.label}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-center justify-between rounded-xl border border-accent/30 bg-accent-soft/50 px-3 py-2">
        <span className="text-[10px] font-medium text-accent">
          Ready to forward calls
        </span>
        <span className="font-mono text-[9px] text-accent">~15 min</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* System architecture                                                 */
/* ------------------------------------------------------------------ */

function System({
  architecture,
}: {
  architecture: CaseStudy["architecture"];
}) {
  return (
    <section
      id="system"
      className="scroll-mt-32 overflow-hidden bg-ink py-16 text-white md:scroll-mt-36 md:py-28"
    >
      <div className="container-page relative">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 h-80 w-80 rounded-full bg-accent/20 blur-[100px]"
        />
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent-soft">
          System
        </p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl tracking-tight md:text-5xl">
          {architecture.title}
        </h2>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/60 md:text-lg">
          {architecture.body}
        </p>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {architecture.layers.map((layer, index) => (
            <div
              key={layer.label}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-white/55">
                  0{index + 1}
                </span>
                {index === 2 ? (
                  <Workflow className="h-4 w-4 text-accent-soft" />
                ) : index === 4 ? (
                  <Database className="h-4 w-4 text-accent-soft" />
                ) : (
                  <Layers className="h-4 w-4 text-white/25" />
                )}
              </div>
              <p className="mt-4 font-semibold text-white">{layer.label}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-white/55">
                {layer.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-accent/25 bg-accent/10 p-5 md:p-6">
          <p className="flex items-start gap-2 text-sm leading-relaxed text-white/80">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-accent-soft" />
            The voice worker never touches the database. Every tool call uses a
            short-lived signed JWT, and tenant data is scoped by PostgreSQL
            row-level security.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {architecture.security.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs text-white/65"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-success" />
              {item}
            </span>
          ))}
        </div>

        <p className="mt-8 text-sm text-white/55">
          Explore{" "}
          <Link
            href="/services/ai-development"
            className="font-medium text-accent-soft underline decoration-white/20 underline-offset-4 hover:decoration-accent-soft"
          >
            AI development
          </Link>{" "}
          or the{" "}
          <Link
            href="/technology"
            className="font-medium text-accent-soft underline decoration-white/20 underline-offset-4 hover:decoration-accent-soft"
          >
            technology stack
          </Link>{" "}
          behind voice products like this.
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Results                                                             */
/* ------------------------------------------------------------------ */

function CaseResults({ cs }: { cs: CaseStudy }) {
  return (
    <section
      id="results"
      className="scroll-mt-32 bg-bg py-16 md:scroll-mt-36 md:py-28"
    >
      <div className="container-page">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
          Results
        </p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl tracking-tight text-ink md:text-5xl">
          What changed after launch
        </h2>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cs.results.map((result) => (
            <article
              key={result.label}
              className="rounded-2xl border border-border bg-bg-soft p-6"
            >
              <p className="font-display text-3xl tracking-tight text-ink md:text-4xl">
                {result.value}
              </p>
              <p className="mt-2 text-sm font-semibold text-ink">
                {result.label}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {result.note}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-8 border-t border-border pt-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
              What we’d measure next
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              We publish the mechanics and the engineering, not invented
              percentages. The next dashboard for this product tracks booked
              revenue, not call volume.
            </p>
          </div>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {cs.measurement.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 rounded-xl border border-border bg-bg-soft px-4 py-3 text-sm text-ink-secondary"
              >
                <Activity className="h-4 w-4 shrink-0 text-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

function CaseFaq({ faqs }: { faqs: CaseStudy["faqs"] }) {
  return (
    <section
      id="faq"
      className="scroll-mt-32 border-y border-border bg-bg-soft py-16 md:scroll-mt-36 md:py-28"
    >
      <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
            FAQ
          </p>
          <h2 className="mt-3 font-display text-3xl tracking-tight text-ink md:text-4xl">
            Questions buyers ask
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink-secondary">
            The short answers we give on a technical walkthrough. If your
            question is not here, ask it on the call.
          </p>
          <div className="mt-8 rounded-2xl border border-border bg-bg p-5">
            <p className="text-sm font-semibold text-ink">
              Want the full walkthrough?
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
              Thirty minutes on the live product: an inbound call, a booking,
              the supervisor console, and the admin view.
            </p>
            <Button asChild variant="outline" className="mt-4 w-full sm:w-auto">
              <Link href="/contact#book">Book a technical walkthrough</Link>
            </Button>
          </div>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.question} value={`faq-${index}`}>
              <AccordionTrigger className="min-h-11">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-base">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Legacy body for projects without a rich case study                  */
/* ------------------------------------------------------------------ */

function LegacyBody({
  project,
  services,
}: {
  project: PortfolioProject;
  services: ReturnType<typeof getService>[];
}) {
  return (
    <>
      <div className="container-page grid gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-16 lg:py-24">
        <div className="min-w-0">
          <section id="challenge" className="scroll-mt-32 pb-14 md:pb-20">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              Challenge
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-ink md:text-4xl">
              The problem before kickoff
            </h2>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-ink-secondary md:text-lg">
              {project.challenge}
            </p>
          </section>

          <section
            id="solution"
            className="scroll-mt-32 border-y border-border bg-bg-soft py-14 md:py-20"
          >
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              Solution
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-ink md:text-4xl">
              What we designed and shipped
            </h2>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-ink-secondary md:text-lg">
              {project.solution}
            </p>
            <p className="mt-6 text-xs text-ink-muted">
              Last updated December 2026 · Reviewed by{" "}
              <Link
                href="/about"
                className="font-medium text-ink-secondary underline decoration-border underline-offset-4 hover:text-accent"
              >
                Srikanth, Founder &amp; CEO
              </Link>
            </p>
          </section>

          {project.legacyFlow?.length ? (
            <section className="pt-14 md:pt-20">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
                How it works
              </p>
              <h2 className="mt-3 font-display text-3xl tracking-tight text-ink md:text-4xl">
                From first step to outcome
              </h2>
              <ol className="mt-8 grid gap-4 sm:grid-cols-2">
                {project.legacyFlow.map((step, i) => (
                  <li
                    key={step}
                    className="rounded-2xl border border-border bg-bg-soft p-5"
                  >
                    <span className="font-mono text-xs text-accent tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          <LegacyResults results={project.results} />

          <div className="mt-10 border-t border-border pt-8">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
              What we’d measure next
            </p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-3">
              {(project.legacyMetrics ?? [
                "Time to first value",
                "Adoption by role",
                "Support tickets on core flows",
              ]).map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-border bg-bg-soft px-4 py-3 text-sm text-ink-secondary"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="border border-border bg-bg-soft p-6">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
              Services
            </p>
            <ul className="mt-3">
              {services.map(
                (service) =>
                  service && (
                    <li key={service.slug}>
                      <Link
                        href={`/services/${service.slug}`}
                        className="flex min-h-11 items-center text-sm text-ink-secondary transition-colors hover:text-accent"
                      >
                        {service.shortTitle}
                      </Link>
                    </li>
                  ),
              )}
            </ul>
            <p className="mt-6 text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
              Tech
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <li
                  key={t}
                  className="border border-border bg-bg px-2.5 py-1 text-xs text-ink-secondary"
                >
                  {t}
                </li>
              ))}
            </ul>
            <MagneticWrapper className="mt-8 w-full">
              <Button asChild className="w-full">
                <Link href="/contact#book">Start a similar project</Link>
              </Button>
            </MagneticWrapper>
          </div>
        </aside>
      </div>

      <HubFaq
        title="Questions about this build"
        description="Scope, stack, and what changed after launch."
        faqs={legacyFaqs(project)}
      />
    </>
  );
}

function LegacyResults({ results }: { results: string[] }) {
  return (
    <section
      id="results"
      className="scroll-mt-32 pt-14 md:pt-20"
      aria-labelledby="results-heading"
    >
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
        Results
      </p>
      <h2
        id="results-heading"
        className="mt-3 font-display text-3xl tracking-tight text-ink md:text-4xl"
      >
        Outcomes after launch
      </h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {results.map((result, i) => (
          <article
            key={result}
            className="rounded-2xl border border-border bg-bg-soft p-6"
          >
            <p className="font-mono text-xs font-medium text-accent tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              {result}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Related work                                                        */
/* ------------------------------------------------------------------ */

function RelatedProjectsCarousel({
  projects,
}: {
  projects: PortfolioProject[];
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  function scrollBy(dir: number) {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({
      left: dir * Math.min(380, el.clientWidth * 0.85),
      behavior: "smooth",
    });
  }

  if (!projects.length) return null;

  return (
    <section
      className="border-t border-border bg-bg-soft py-16 md:py-24"
      aria-labelledby="related-projects-heading"
    >
      <div className="container-page">
        <div className="flex items-end justify-between gap-4">
          <Reveal>
            <h2
              id="related-projects-heading"
              className="font-display text-3xl tracking-tight text-ink md:text-4xl"
            >
              More case work
            </h2>
            <p className="mt-2 max-w-xl text-ink-secondary">
              Other engagements across product, brand, and growth.
            </p>
          </Reveal>
          <div className="hidden gap-2 sm:flex">
            <button
              type="button"
              aria-label="Scroll related projects left"
              onClick={() => scrollBy(-1)}
              className="inline-flex h-11 w-11 items-center justify-center border border-border hover:border-accent hover:text-accent"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Scroll related projects right"
              onClick={() => scrollBy(1)}
              className="inline-flex h-11 w-11 items-center justify-center border border-border hover:border-accent hover:text-accent"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
      <div
        ref={scrollerRef}
        className="mt-8 flex gap-4 overflow-x-auto px-5 pb-2 snap-x snap-mandatory md:px-[max(1.25rem,calc((100vw-72rem)/2))] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((p) => (
          <Link
            key={p.slug}
            href={`/portfolio/${p.slug}`}
            className="group w-[min(85vw,24rem)] shrink-0 snap-start"
          >
            <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-surface-2 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5">
              <ProjectPreviewFrame slug={p.slug} />
            </div>
            <div className="mt-4 flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-accent">
                  {p.category}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-ink group-hover:text-accent">
                  {p.title}
                </h3>
              </div>
              <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-ink-muted group-hover:text-accent" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
