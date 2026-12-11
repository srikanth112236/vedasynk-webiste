import Link from "next/link";
import { FinalCta } from "@/components/sections/final-cta";
import { HubFaq } from "@/components/sections/hub-faq";
import { TrustLine } from "@/components/sections/trust-line";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { CASE_STUDIES } from "@/content/case-studies";
import { CASE_STUDIES_FAQS } from "@/content/hub-faqs";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Software Case Studies",
  description:
    "Deep Vedasynk case studies: a fintech wallet MVP, a multi-clinic operations platform, and a brand-led ecommerce growth programme.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/case-studies" },
        ])}
      />
      <PageHero
        eyebrow="Case studies"
        title="Deeper looks at how outcomes were earned"
        description="Challenge, approach, and measurable results from engagements where product craft and delivery discipline mattered."
        secondaryCta={{ label: "Portfolio", href: "/portfolio" }}
      />

      <section className="border-b border-border bg-bg-soft py-12 md:py-16">
        <div className="container-page grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <h2 className="font-display text-2xl tracking-tight text-ink md:text-3xl">
              Three engagements, one pattern
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
              Each first phase was scoped around a measurable change—a
              trustworthy pilot, one shared calendar, or a brand and acquisition
              system that told the same story. None of them started with a
              feature list.
            </p>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary">
              The write-ups cover the constraint, the build, and what changed.
              For live products and platforms, see the{" "}
              <Link
                href="/portfolio"
                className="font-medium text-accent hover:underline"
              >
                product and platform work
              </Link>
              .
            </p>
          </div>
          <ul className="space-y-2 self-center">
            {[
              "Fintech MVP · pilot readiness",
              "Clinic network · one shared calendar",
              "Ecommerce · brand and growth together",
            ].map((item) => (
              <li
                key={item}
                className="rounded-xl border border-border bg-bg px-4 py-3 text-sm text-ink-secondary"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-bg py-16 md:py-24">
        <div className="container-page">
          <SectionHeading title="Featured case studies" />
          <div className="mt-12 space-y-0">
            {CASE_STUDIES.map((study, i) => (
              <Reveal key={study.slug}>
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="group grid gap-4 border-t border-border py-10 md:grid-cols-[1fr_2fr]"
                >
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-accent">
                      {study.industry}
                    </p>
                    <p className="mt-2 font-mono text-sm text-ink-muted">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                  </div>
                  <div>
                    <h2 className="text-2xl font-semibold text-ink group-hover:text-accent">
                      {study.title}
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
                      {study.summary}
                    </p>
                    <span className="mt-4 inline-block text-sm font-medium text-accent">
                      Read case study →
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <HubFaq
        title="Questions about these case studies"
        description="How the outcomes were measured, what stays private, and how to find the closest example."
        faqs={CASE_STUDIES_FAQS}
      />

      <TrustLine />

      <FinalCta />
    </>
  );
}
