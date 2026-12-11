"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { JsonLd } from "@/components/seo/json-ld";
import { faqSchema } from "@/lib/schema";

export type FaqItem = { question: string; answer: string };

export function HubFaq({
  id = "faq",
  eyebrow = "FAQ",
  title,
  description,
  faqs,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  faqs: FaqItem[];
  className?: string;
}) {
  if (!faqs.length) return null;

  return (
    <section
      id={id}
      className={`scroll-mt-32 border-y border-border bg-bg-soft py-16 md:scroll-mt-36 md:py-24 ${className}`}
    >
      <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
            {eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl tracking-tight text-ink md:text-4xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink-secondary">
              {description}
            </p>
          ) : null}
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

      <JsonLd data={faqSchema(faqs)} />
    </section>
  );
}
