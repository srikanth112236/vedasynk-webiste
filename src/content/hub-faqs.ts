import type { FaqItem } from "@/components/sections/hub-faq";

export const BLOG_FAQS: FaqItem[] = [
  {
    question: "How often do you publish new guides?",
    answer:
      "When there is something specific to say. We prefer a small library of original guides over a daily stream of rewritten advice.",
  },
  {
    question: "Can I quote or republish a guide?",
    answer:
      "Quote a short excerpt with a link to the original. Do not republish the full article without written permission.",
  },
  {
    question: "Do you accept guest posts?",
    answer:
      "Rarely. We consider original research, a real case study, or a technical walkthrough from a practitioner—not general marketing submissions.",
  },
  {
    question: "Who writes the guides?",
    answer:
      "The Vedasynk product team, reviewed by Srikanth, Founder and CEO. Each guide is grounded in client work or our own products.",
  },
];

export const SERVICES_FAQS: FaqItem[] = [
  {
    question: "What services does Vedasynk provide?",
    answer:
      "One team for websites, custom software, mobile apps, UI/UX, branding, graphic design, SEO, digital marketing, AI, cloud, DevOps, MVP and SaaS builds, and ongoing support. We scope the mix around the outcome, not a fixed package.",
  },
  {
    question: "Can we hire one team for design, engineering, and growth?",
    answer:
      "Yes. Product, brand, and growth sit in the same studio, so the website, app, and campaign do not drift into three different stories. You get one accountable lead and one written scope.",
  },
  {
    question: "How does a project start?",
    answer:
      "A discovery call, a short written brief, and a fixed phase-one scope with milestones and a demo cadence. We do not start with an open-ended retainer or a feature wishlist.",
  },
  {
    question: "Do you work with clients outside Bangalore?",
    answer:
      "Yes. The studio is in Bangalore and delivers remotely across India, the US, UK, UAE, and Australia. Calls, demos, and reviews run on your timezone where possible.",
  },
  {
    question: "How long does a typical engagement take?",
    answer:
      "Brand identity is usually two to four weeks, a marketing site four to eight weeks, and custom software eight to fourteen weeks. Larger platforms are phased so something useful ships early.",
  },
];

export const SOLUTIONS_FAQS: FaqItem[] = [
  {
    question: "Which solution fits an early-stage startup?",
    answer:
      "Start with MVP development: one audience, one spine journey, and a launch metric. Add SaaS or enterprise scope only when real users and a paying use case justify it.",
  },
  {
    question: "We already have a product. Can you take it over?",
    answer:
      "Usually. We audit the code, infrastructure, and delivery process first, then stabilise, document, and agree a roadmap. We will say plainly if a rebuild is cheaper than a rescue.",
  },
  {
    question: "Do you build SaaS with billing and multi-tenancy?",
    answer:
      "Yes. Accounts, roles, tenant isolation, subscriptions, invoices, and admin views are part of the SaaS solution, not an afterthought. We use PostgreSQL row-level security and scoped sessions.",
  },
  {
    question: "How is enterprise software different from a normal app?",
    answer:
      "More attention to permissions, audit trails, integrations, data migration, procurement, and support. The build is slower because the operational risk is higher.",
  },
];

export const INDUSTRIES_FAQS: FaqItem[] = [
  {
    question: "Do you have experience in our industry?",
    answer:
      "We have shipped work for healthcare, education, real estate, hospitality, retail, finance, logistics, manufacturing, SaaS, and startups. We still start with discovery because every operation has its own constraints.",
  },
  {
    question: "Can you work with our compliance requirements?",
    answer:
      "We design for data minimisation, role-based access, audit trails, and secure integrations. Legal and clinical compliance is reviewed with your team; we do not claim to replace your counsel.",
  },
  {
    question: "Do you build for field teams and front desks?",
    answer:
      "Yes. Mobile-first workflows, checklists, signatures, photos, offline handling, and role-based views are common in our operations platforms.",
  },
  {
    question: "How do you learn our workflows?",
    answer:
      "Shadowing, interviews, and a process map before design. We test the map with the people who do the work, then scope phase one around the bottleneck that costs the most.",
  },
];

export const PORTFOLIO_FAQS: FaqItem[] = [
  {
    question: "Are these live products or concept builds?",
    answer:
      "Both. Each card labels the engagement: live SaaS, client platform, or reference build. Where a link is available, you can open the live product.",
  },
  {
    question: "Can we see a demo under NDA?",
    answer:
      "Yes, for relevant work. Some client names and data stay private, so we walk through the product and outcomes in a scoped call rather than publishing everything.",
  },
  {
    question: "Do you work under NDA?",
    answer:
      "Yes. We can sign before discovery and keep client names, data, and proprietary detail out of public case studies.",
  },
  {
    question: "What does a similar engagement cost?",
    answer:
      "It depends on scope: number of roles, integrations, workflows, and the state of the existing product. A discovery call ends with a written phase-one scope and a range, not a vague day rate.",
  },
];

export const CASE_STUDIES_FAQS: FaqItem[] = [
  {
    question: "Are the metrics in these case studies verified?",
    answer:
      "Figures come from client reporting or the live build where permission allows. When a number cannot be published, we describe the change qualitatively and say so.",
  },
  {
    question: "Can you share the full story behind a case study?",
    answer:
      "Yes. A discovery call can include an NDA walkthrough of the product, the constraints, and the decisions that are not in the public write-up.",
  },
  {
    question: "Which case study is closest to our situation?",
    answer:
      "Tell us whether the problem is acquisition, operations, or product. We will point to the closest engagement and explain what would transfer—and what would not.",
  },
  {
    question: "Do you publish client names?",
    answer:
      "Only with permission. NDA work is described by sector and outcome, never with a logo we do not have the right to use.",
  },
];

export const CAREERS_FAQS: FaqItem[] = [
  {
    question: "Are you hiring right now?",
    answer:
      "The team is small and hires when a real project needs a role. Send relevant work and a short note about what you want to build; we keep good introductions on file.",
  },
  {
    question: "Do you hire remotely?",
    answer:
      "The studio is in Bangalore. Senior roles can work hybrid or remote with overlap hours; junior roles benefit from time in the room.",
  },
  {
    question: "What does the hiring process look like?",
    answer:
      "A portfolio review, a conversation about craft and constraints, and a short paid exercise tied to real work. No unpaid take-home projects.",
  },
  {
    question: "Do you take interns or freshers?",
    answer:
      "Occasionally, when there is a real mentor and a live project. A portfolio, GitHub, or writing sample matters more than a cover letter.",
  },
];

export const CONTACT_FAQS: FaqItem[] = [
  {
    question: "How quickly will you reply?",
    answer:
      "Within one to two business days. If the brief is urgent, WhatsApp is the fastest channel and the number is on this page.",
  },
  {
    question: "What should I include in a project brief?",
    answer:
      "The goal, the audience, the deadline, a budget range, and links to anything that already exists. A short, honest brief is more useful than a forty-page deck.",
  },
  {
    question: "Can we book a call without a brief?",
    answer:
      "Yes. A 30-minute call is enough to decide whether there is a fit. You do not need to prepare a deck for the first conversation.",
  },
  {
    question: "Do you sign NDAs?",
    answer:
      "Yes, before discovery if needed. Send the document with the brief and we will review it before the call.",
  },
];
