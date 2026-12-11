"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/sections/section-heading";
import { ProjectPreviewFrame } from "@/components/sections/project-preview-frame";
import { PROJECTS } from "@/content/portfolio";

gsap.registerPlugin(ScrollTrigger);

export function HorizontalPortfolio() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const progress = progressRef.current;
    if (!section || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const getDistance = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 96);

      gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top 64px",
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 0.7,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (progress) {
              progress.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-bg-soft py-20 lg:flex lg:min-h-[calc(100svh-4rem)] lg:flex-col lg:justify-center lg:py-12"
    >
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Live portfolio"
            title="Shipped platforms & client systems"
            description="Scroll through 6 production platforms—operations OS, voice AI, vertical SaaS, B2B networks, and healthcare."
          />
          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-xs text-ink-muted lg:inline-flex">
              Scroll to pan →
            </span>
            <Button asChild variant="outline">
              <Link href="/portfolio">View all 7 projects</Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-10 lg:mt-12">
        <div
          ref={trackRef}
          className="container-page grid gap-8 lg:max-w-none lg:flex lg:w-max lg:gap-7 lg:px-[max(2rem,calc((100vw-76rem)/2))]"
        >
          {PROJECTS.slice(0, 6).map((project, i) => (
            <article
              key={project.slug}
              className="group flex flex-col lg:w-[29rem] lg:shrink-0 xl:w-[32rem]"
            >
              <Link href={`/portfolio/${project.slug}`} className="block">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-surface-2">
                  <ProjectPreviewFrame slug={project.slug} />
                  <div className="pointer-events-none absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between">
                    <span className="rounded-full border border-border bg-bg/90 px-3 py-1 font-mono text-[11px] font-medium text-ink backdrop-blur-sm tabular-nums">
                      {String(i + 1).padStart(2, "0")} · {project.highlightMetric ?? project.year}
                    </span>
                    <span className="flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-ink text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted tabular-nums">
                {project.category} · {project.year}
              </p>
              <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-ink transition-colors group-hover:text-accent">
                <Link href={`/portfolio/${project.slug}`}>{project.title}</Link>
              </h3>
              <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-secondary">
                {project.summary}
              </p>
              <div className="mt-3.5 flex items-center gap-4 text-xs font-medium">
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
          ))}
        </div>
      </div>

      <div className="container-page mt-8 hidden lg:block">
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-border">
          <div
            ref={progressRef}
            className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-accent to-[#0d9488]"
          />
        </div>
      </div>
    </section>
  );
}
