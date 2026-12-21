import { CalendlyEmbed } from "@/components/forms/calendly-embed";
import { ContactForm } from "@/components/forms/contact-form";
import { FinalCta } from "@/components/sections/final-cta";
import { HubFaq } from "@/components/sections/hub-faq";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE } from "@/lib/constants";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { CONTACT_FAQS } from "@/content/hub-faqs";

export const metadata = buildMetadata({
  title: "Contact Vedasynk | Software & AI Studio, Bangalore",
  description:
    "Book a discovery call, send a project brief, or reach the Bangalore studio on WhatsApp, phone, or email. We reply within one to two business days.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <PageHero
        eyebrow="Contact"
        title="Tell us what you want to build"
        description="Share a short brief or book a discovery call. We typically respond within one to two business days with questions and a recommended next step."
        primaryCta={{ label: "Book a call", href: "#book" }}
        secondaryCta={{ label: "WhatsApp", href: `https://wa.me/${SITE.whatsapp}` }}
      />

      <section className="border-b border-border bg-bg-soft py-10 md:py-14">
        <div className="container-page grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              n: "01",
              t: "You send a brief",
              d: "A short note with the goal, audience, timeline, budget range, and links to anything that already exists.",
            },
            {
              n: "02",
              t: "We reply",
              d: "Within one to two business days, with questions and a recommended next step. No automated sales sequence.",
            },
            {
              n: "03",
              t: "We talk",
              d: "A 30-minute call on goals, constraints, and whether Vedasynk is the right fit for the phase.",
            },
            {
              n: "04",
              t: "You get a scope",
              d: "A written phase one with milestones, timeline, and a range—so you can compare it with any other proposal.",
            },
          ].map((step) => (
            <div
              key={step.n}
              className="rounded-2xl border border-border bg-bg p-5"
            >
              <p className="font-mono text-xs text-accent">{step.n}</p>
              <p className="mt-2 text-sm font-semibold text-ink">{step.t}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                {step.d}
              </p>
            </div>
          ))}
        </div>
        <p className="container-page mt-6 max-w-3xl text-sm leading-relaxed text-ink-secondary">
          If you already have a deck, a Figma file, or a live product, send the
          links. We will read them before the call and arrive with questions,
          not a generic pitch.
        </p>
      </section>

      <section className="bg-bg py-16 md:py-24">
        <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeading
              title="Reach us directly"
              description="Prefer a conversation over a form? Use any channel below."
            />
            <ul className="mt-8 space-y-5 text-sm">
              <li>
                <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                  Sales
                </p>
                <a
                  href={`mailto:${SITE.emailSales}`}
                  className="mt-1 flex min-h-11 items-center text-ink hover:text-accent"
                >
                  {SITE.emailSales}
                </a>
              </li>
              <li>
                <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                  Phone
                </p>
                <a
                  href={`tel:${SITE.phone}`}
                  className="mt-1 flex min-h-11 items-center text-ink hover:text-accent"
                >
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                  WhatsApp
                </p>
                <a
                  href={`https://wa.me/${SITE.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 flex min-h-11 items-center text-ink hover:text-accent"
                >
                  {SITE.whatsappDisplay}
                </a>
              </li>
              <li>
                <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                  Careers
                </p>
                <a
                  href={`mailto:${SITE.emailHr}`}
                  className="mt-1 flex min-h-11 items-center text-ink hover:text-accent"
                >
                  {SITE.emailHr}
                </a>
              </li>
              <li>
                <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                  Location
                </p>
                <p className="mt-1 text-ink-secondary">{SITE.address}</p>
              </li>
            </ul>
          </div>

          <div>
            <SectionHeading title="Project inquiry" />
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section id="book" className="scroll-mt-24 bg-bg-soft py-16 md:py-24">
        <div className="container-page">
          <SectionHeading
            title="Book a discovery call"
            description="Pick a time that works. We’ll clarify goals, constraints, and whether we’re a fit."
          />
          <div className="mt-10 rounded-xl border border-border bg-bg p-3 shadow-sm md:p-5">
            <CalendlyEmbed height={780} />
          </div>
        </div>
      </section>

      <HubFaq
        title="Questions before you reach out"
        description="Response time, what to send, and how the first call works."
        faqs={CONTACT_FAQS}
      />

      <FinalCta
        title="Prefer email?"
        description={`Write to ${SITE.emailSales} with your goal and timeline.`}
      />
    </>
  );
}
