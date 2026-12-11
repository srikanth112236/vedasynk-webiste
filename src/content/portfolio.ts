export type CaseChapterVisual =
  | "call"
  | "grounding"
  | "booking"
  | "supervisor"
  | "onboarding";

export type CaseStudy = {
  seoTitle: string;
  seoDescription: string;
  updated: string;
  stats: { value: string; label: string }[];
  inShort: string[];
  facts: { label: string; value: string }[];
  chapters: {
    id: string;
    kicker: string;
    title: string;
    body: string;
    points: string[];
    visual: CaseChapterVisual;
  }[];
  architecture: {
    title: string;
    body: string;
    layers: { label: string; detail: string }[];
    security: string[];
  };
  results: { value: string; label: string; note: string }[];
  measurement: string[];
  faqs: { question: string; answer: string }[];
};

export type PortfolioProject = {
  slug: string;
  title: string;
  client: string;
  category: string;
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
  services: string[];
  tech: string[];
  year: string;
  liveUrl?: string;
  highlightMetric?: string;
  caseStudy?: CaseStudy;
  legacyFaqs?: { question: string; answer: string }[];
  legacyMetrics?: string[];
  legacyFlow?: string[];
};

export const PROJECTS: PortfolioProject[] = [
  {
    slug: "hvac-operations-platform",
    title: "One-login Operations OS for HVAC contractors",
    client: "Coolvane HVAC · Reference Build",
    category: "Operations OS · White-Label SaaS",
    highlightMetric: "25 screens · 5 workspaces · 1 login",
    summary:
      "A single-login platform uniting public website, Content Studio CMS with immutable restore points, CRM, dispatch, quotations, invoicing, payroll, and newsletters.",
    challenge:
      "Service contractors typically juggle a disconnected website, spreadsheets, shared inbox, dispatch board, and accounting tool—causing double-bookings, re-keyed totals, and stale customer records.",
    solution:
      "We engineered one unified platform where a public enquiry becomes a scored lead, a dispatch job, a revision-locked quotation, an invoice, and a payroll commission on one shared timeline—with Content Studio editing the public site without a deploy.",
    results: [
      "25 connected screens across 5 role-based workspaces in 1 login",
      "Immutable revision ledger with site, page, and field-level rollback",
      "Content updates publish to open browsers in under 10 seconds",
      "Zero spreadsheets: lead, quote, invoice, and payroll share one record",
    ],
    services: [
      "enterprise-software",
      "saas-development",
      "web-development",
      "ui-ux-design",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Role-Based Auth",
      "Tailwind CSS",
    ],
    legacyMetrics: [
      "Publish-to-browser time",
      "Double bookings after launch",
      "Quote-to-invoice conversion",
      "Payroll reconciliation time",
    ],
    legacyFlow: [
      "A web enquiry lands as a scored lead.",
      "The dispatcher assigns a visit from the diary board.",
      "The engineer closes a checklist, parts, photos, and a signature.",
      "The quote converts to an invoice, and commission lands in payroll.",
    ],
    legacyFaqs: [
      {
        question: "What does the HVAC platform replace?",
        answer:
          "The public website and Content Studio, CRM and lead pipeline, dispatch and jobs, quotations, invoices, payroll, and newsletters—inside one login with role-based permissions.",
      },
      {
        question: "How do content revisions work?",
        answer:
          "Every publish creates an immutable snapshot with the author, timestamp, and changed fields. A site, page, or single field can be restored without touching invoices, jobs, or payroll.",
      },
      {
        question: "Can it handle dispatch and double bookings?",
        answer:
          "The diary board shows engineer availability and refuses overlapping visits. Job files carry checklists, parts, photos, and signatures, and the customer portal updates when the job closes.",
      },
      {
        question: "What is the stack?",
        answer:
          "Next.js, TypeScript, PostgreSQL, role-based authentication, and Tailwind CSS, with one content document shared by the website, portal, and documents.",
      },
    ],
    year: "2026",
  },
  {
    slug: "vedavoice-ai-receptionist",
    title: "VedaVoice — 24/7 AI Voice Receptionist & Booking SaaS",
    client: "Vedasynk Product · Live SaaS",
    category: "Applied AI · Voice SaaS",
    highlightMetric: "First-ring answer · 20 industry packs",
    liveUrl: "https://dashboard.kindstone-eaab21b4.eastus2.azurecontainerapps.io/",
    summary:
      "An AI phone receptionist and appointment-booking platform that answers every inbound call on the first ring, qualifies intent, and books directly into calendars.",
    challenge:
      "Clinics, salons, legal offices, and local service teams lose high-intent callers after hours or when front-desk staff are busy—resulting in missed bookings and wasted ad spend.",
    solution:
      "We built a low-latency voice AI platform with noise isolation, English/Spanish bilingual fluency, direct Google Calendar booking, 100-point automated call QA, live whisper/takeover controls, and 20 industry packs.",
    results: [
      "24/7 first-ring call answering with zero missed inbound leads",
      "Direct calendar booking and bilingual EN/ES conversation support",
      "100-point automated call QA with live supervisor whisper & takeover",
      "Deployed on Azure Container Apps with 7 tiered SaaS plans",
    ],
    services: [
      "ai-development",
      "saas-development",
      "api-development",
      "ui-ux-design",
    ],
    tech: [
      "Next.js",
      "Voice AI",
      "Azure Container Apps",
      "Google Calendar API",
      "PostgreSQL",
    ],
    caseStudy: {
      seoTitle: "VedaVoice Case Study: 24/7 AI Voice Receptionist",
      seoDescription:
        "How Vedasynk built VedaVoice: a sub-second AI receptionist that answers 24/7, books Google Calendar slots, handles EN/ES calls, and scores every call for QA.",
      updated: "December 2026",
      stats: [
        { value: "<1.1s", label: "End-to-end response" },
        { value: "24/7", label: "Call coverage" },
        { value: "EN / ES", label: "Bilingual calls" },
        { value: "15 min", label: "To go live" },
      ],
      inShort: [
        "VedaVoice answers inbound calls on the first ring, qualifies the caller against the business's own pricing, hours, and service-area rules, and books a confirmed slot before the call ends.",
        "A supervisor can read the live transcript, whisper guidance to the agent, or take over the call. Every call is scored for latency, sentiment, and policy adherence.",
        "The voice worker never touches the database. Short-lived signed tokens, PostgreSQL row-level security, and a separate Azure control plane keep each tenant isolated.",
      ],
      facts: [
        { label: "Client", value: "Vedasynk product · live SaaS" },
        { label: "Scope", value: "Inbound, outbound, portal, integrations" },
        {
          label: "Stack",
          value: "LiveKit Cloud · Azure · FastAPI · PostgreSQL 16 · Next.js",
        },
        {
          label: "Voice",
          value: "Deepgram Nova-3 · Gemini 2.5 Flash · Inworld / Rime",
        },
        { label: "Status", value: "Live · 7 plans · 20 industry packs" },
        { label: "Updated", value: "December 2026" },
      ],
      chapters: [
        {
          id: "answer",
          kicker: "01 · Answer",
          title: "A first ring that never goes to voicemail",
          body:
            "The call lands on an IP-allowlisted SIP trunk, enters a LiveKit media room, and is answered by a voice worker that runs the speech-to-text, language-model, and text-to-speech loop in one session. Telephony noise cancellation and semantic end-of-turn detection keep the conversation natural when the caller is in a van, a clinic, or a noisy shop floor.",
          points: [
            "Twilio and Telnyx SIP with allowlisted trunks",
            "LiveKit Cloud WebRTC and SIP media rooms",
            "BVC / BVCTelephony noise cancellation",
            "Semantic turn detection instead of fixed silence timers",
          ],
          visual: "call",
        },
        {
          id: "grounding",
          kicker: "02 · Grounding",
          title: "Answers only from the business's own rules",
          body:
            "Before the agent speaks, it retrieves approved snippets from the client's FAQs, price list, warranty terms, and service-area rules. A confidence score decides whether to answer, ask a clarifying question, or hand the call to a human. The agent is instructed never to invent a price or promise.",
          points: [
            "Retrieval over approved PDFs, catalogues, and FAQs",
            "Confidence scoring on every retrieved answer",
            "Service-area and ZIP validation",
            "Explicit escalation when an answer is not supported",
          ],
          visual: "grounding",
        },
        {
          id: "booking",
          kicker: "03 · Booking",
          title: "Books the job while the caller is still talking",
          body:
            "The agent checks real availability across staff and branch calendars, holds the slot while it confirms the caller's details, and writes the booking back to Google Calendar or Calendly. A double-booking guard prevents two callers from taking the same slot, and an SMS link handles reschedules without another phone call.",
          points: [
            "Two-way Google Calendar and Calendly sync",
            "Slot hold with a double-booking guard",
            "Google Meet links or field arrival windows",
            "One-tap SMS reschedule and cancel",
          ],
          visual: "booking",
        },
        {
          id: "supervision",
          kicker: "04 · Supervision",
          title: "A human can step in without the caller noticing",
          body:
            "The supervisor portal streams the live transcript and call state. A manager can send a silent whisper to the agent, join the LiveKit room, or take over the conversation in one click. After the call, the same record carries the transcript, recording, sentiment, and a 100-point QA score.",
          points: [
            "Live transcript and call-state monitoring",
            "Silent whisper coaching mid-call",
            "Barge-in and one-click takeover",
            "Automated QA score, replay, and answer fixes",
          ],
          visual: "supervisor",
        },
        {
          id: "onboarding",
          kicker: "05 · Launch",
          title: "From a new number to live calls in 15 minutes",
          body:
            "A new tenant gets an isolated workspace, a local or toll-free number, an industry pack, a neural voice, and a knowledge base. Calendar and CRM connections run through OAuth, and the final step is a real browser or phone test that verifies booking and alerts before forwarding is switched on.",
          points: [
            "Workspace and E.164 number provisioning",
            "Industry pack, persona, hours, and emergency rules",
            "Knowledge base and service-territory upload",
            "Browser or phone verification before go-live",
          ],
          visual: "onboarding",
        },
      ],
      architecture: {
        title: "One call, five boundaries",
        body:
          "Real-time media and business data are deliberately separated. The voice worker runs on LiveKit Cloud; the CRM, calendar, and secrets stay inside an Azure control plane. Every tool call crosses a short-lived signed token, never a direct database connection.",
        layers: [
          {
            label: "PSTN & carriers",
            detail: "Twilio / Telnyx SIP · IP-allowlisted trunks",
          },
          {
            label: "LiveKit Cloud",
            detail: "WebRTC and SIP media rooms",
          },
          {
            label: "Voice pipeline",
            detail: "Deepgram Nova-3 → Gemini 2.5 Flash → Inworld / Rime",
          },
          {
            label: "Tool layer",
            detail: "Call-scoped JWT · no direct database access",
          },
          {
            label: "Azure control plane",
            detail: "FastAPI · PostgreSQL 16 with tenant RLS · dialer and outbox workers",
          },
          {
            label: "Portal & integrations",
            detail: "Next.js portal · Google Calendar · HubSpot / GHL · Pipedrive · Sheets",
          },
        ],
        security: [
          "PostgreSQL row-level security",
          "Call-scoped signed JWTs",
          "AES-256-GCM secret vault",
          "Signed provider webhooks",
          "HttpOnly SameSite sessions",
          "PII-redacted operational logs",
        ],
      },
      results: [
        {
          value: "<1.1s",
          label: "End-to-end response",
          note: "Answer, retrieve, and start speaking inside the first second.",
        },
        {
          value: "24/7",
          label: "Coverage",
          note: "Nights, weekends, and peak hours without hold music.",
        },
        {
          value: "EN / ES",
          label: "Bilingual",
          note: "Native speech recognition and synthesis in both languages.",
        },
        {
          value: "100-pt",
          label: "Call QA",
          note: "Latency, sentiment, and policy adherence scored per call.",
        },
      ],
      measurement: [
        "Booked-job rate by channel and hour",
        "After-hours capture rate",
        "Cost per booked call versus front-desk time",
        "QA pass rate and escalation reasons",
      ],
      faqs: [
        {
          question: "How fast does VedaVoice answer a call?",
          answer:
            "VedaVoice is designed for a sub-second answer and an end-to-end conversational response under 1.1 seconds. It answers concurrently, so a second or third caller does not wait for the first call to finish.",
        },
        {
          question: "Can it book directly into Google Calendar or Calendly?",
          answer:
            "Yes. VedaVoice checks real availability across staff and branch calendars, holds the slot while it confirms details, and writes the booking back to Google Calendar or Calendly. It can also send a Google Meet link or an arrival window, plus an SMS reschedule link.",
        },
        {
          question: "How does VedaVoice avoid inventing prices or policies?",
          answer:
            "The agent answers from an approved knowledge base of FAQs, price lists, warranty terms, and service-area rules. Each retrieved answer carries a confidence score, and unsupported questions are escalated to a human instead of guessed.",
        },
        {
          question: "Does it work when the caller is in a noisy place?",
          answer:
            "Yes. The call runs through LiveKit telephony noise cancellation (BVC / BVCTelephony) with semantic turn detection, so road noise, interruptions, and natural pauses do not create robotic delays.",
        },
        {
          question: "Can a supervisor listen or take over a live call?",
          answer:
            "A supervisor can watch the live transcript, send a silent whisper to the agent, join the LiveKit room, or take over the conversation in one click. The caller does not hear the whisper.",
        },
        {
          question: "Is outbound calling compliant?",
          answer:
            "Every outbound attempt passes a pre-dial gate: prior express consent, DNC and suppression scrubbing, local calling windows, frequency caps, and instant opt-out. Calls that fail a check are deferred or suppressed with an audit trail.",
        },
        {
          question: "How long does it take to go live?",
          answer:
            "The onboarding flow is designed to take about 15 minutes across five steps: workspace and number, industry pack and persona, knowledge base, calendar and CRM connections, then a browser or phone verification before forwarding is enabled.",
        },
        {
          question: "How is tenant data isolated?",
          answer:
            "PostgreSQL row-level security scopes every tenant table, the voice worker uses short-lived signed tokens instead of database access, secrets are encrypted per tenant in an AES-256-GCM vault, and provider webhooks are cryptographically verified.",
        },
      ],
    },
    year: "2026",
  },
  {
    slug: "steyzi-stay-os",
    title: "Steyzi — PG & Hostel Management Platform",
    client: "Steyzi · Flagship Vedasynk SaaS",
    category: "Vertical SaaS · PropTech",
    highlightMetric: "Bed maps · QR/UPI rent · Gate passes",
    liveUrl: "https://a0c80091-steyzi-website.srikanth-8ab.workers.dev/",
    summary:
      "An operations HQ for Paying Guest accommodations and student hostels in India—unifying bed occupancy maps, KYC onboarding, UPI rent collection, and digital gate passes.",
    challenge:
      "PG owners and hostel wardens managed hundreds of beds, rent reminders, visitor logs, and parent approvals across paper registers and chaotic WhatsApp groups.",
    solution:
      "We designed and shipped Steyzi with an owner control panel and dedicated resident portal: live floor/bed occupancy, digital KYC/e-sign, automated QR/UPI rent tracking, visitor OTPs, and parent-approved gate passes.",
    results: [
      "Replaced manual registers and WhatsApp threads with one Stay OS",
      "Automated QR/UPI rent collection and overdue fee reminders",
      "Digital gate passes with parent/warden approvals and visitor OTPs",
      "Edge-deployed on Cloudflare Workers for instant nationwide load",
    ],
    services: [
      "saas-development",
      "web-development",
      "ui-ux-design",
      "cloud-solutions",
    ],
    tech: [
      "Next.js",
      "Cloudflare Workers",
      "TypeScript",
      "PostgreSQL",
      "UPI / QR",
    ],
    legacyMetrics: [
      "Bed occupancy visibility",
      "Rent collected on time",
      "Gate-pass approval time",
      "Move-in support calls",
    ],
    legacyFlow: [
      "A resident is onboarded with KYC and a bed map.",
      "Rent is collected by QR/UPI and reconciled in the ledger.",
      "Visitors receive an OTP, and a gate pass is approved.",
      "The owner sees occupancy, dues, and approvals in one panel.",
    ],
    legacyFaqs: [
      {
        question: "Who is Steyzi for?",
        answer:
          "PG owners, hostel managers, and student accommodation operators in India who need one system for occupancy, rent, KYC, visitors, and gate passes.",
      },
      {
        question: "How does rent collection work?",
        answer:
          "Residents pay by QR or UPI, the ledger records the payment, and overdue reminders go out automatically. Owners see collected, outstanding, and overdue balances by property.",
      },
      {
        question: "How are visitors and gate passes handled?",
        answer:
          "Visitors receive an OTP, residents request a gate pass, and a parent or warden approves it. Every entry is logged against the resident and room.",
      },
      {
        question: "What is the stack?",
        answer:
          "Next.js and TypeScript on Cloudflare Workers, PostgreSQL for records, and UPI/QR for rent collection and reconciliation.",
      },
    ],
    year: "2025",
  },
  {
    slug: "meshvi-b2b-deal-network",
    title: "MESHVI — Intent-First B2B Deal & Partnership Network",
    client: "MESHVI · Vedasynk Venture",
    category: "B2B Network · Enterprise",
    highlightMetric: "DNS-verified · Double-opt-in Deal Rooms",
    liveUrl: "https://www.meshvi.org/",
    summary:
      "A high-trust B2B networking and deal-making platform using natural-language intent matching, corporate DNS verification, and private NDA Deal Rooms across 4 global regions.",
    challenge:
      "Founders and enterprise buyers waste hours filtering cold outreach and unverified profiles across noisy social networks before a real partnership conversation can start.",
    solution:
      "We engineered an intent-first matching engine with corporate DNS identity verification, mandatory double-opt-in consent to eliminate cold spam, and private Deal Rooms with built-in mutual NDAs.",
    results: [
      "Corporate DNS verification ensures every participant is genuine",
      "Mandatory double-opt-in eliminates unsolicited cold outreach",
      "Private Deal Rooms with mutual NDAs across IN, AU, UK/EU, and US",
      "Interactive live sandbox lets buyers test intent matching instantly",
    ],
    services: [
      "saas-development",
      "ai-development",
      "ui-ux-design",
      "web-development",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Intent Search",
      "DNS Verification",
      "Tailwind CSS",
    ],
    legacyMetrics: [
      "Verified companies",
      "Qualified introductions",
      "NDA acceptance time",
      "Cold-spam reports",
    ],
    legacyFlow: [
      "A company verifies its domain and builds a profile.",
      "It states a real mandate and the target corridor.",
      "Both sides accept an NDA in a private deal room.",
      "Only then are contact details and documents exchanged.",
    ],
    legacyFaqs: [
      {
        question: "What is a verified deal room?",
        answer:
          "A private room where both companies have verified their domain, signed an NDA, and stated a real mandate before any contact details are exchanged.",
      },
      {
        question: "How do you prevent cold spam?",
        answer:
          "Double opt-in, domain verification, NDA acceptance, and intent matching. There are no scraped lists and no open inbox.",
      },
      {
        question: "Which corridors does it support?",
        answer:
          "The product is built for cross-border B2B mandates, with India–UK, India–US, and GCC corridors as the first use cases.",
      },
      {
        question: "What is the stack?",
        answer:
          "Next.js, TypeScript, intent search, DNS verification, and Tailwind CSS.",
      },
    ],
    year: "2026",
  },
  {
    slug: "custom-ats-ai-recruitment-crm",
    title: "Custom ATS + AI Recruitment CRM",
    client: "Enterprise Staffing & HR",
    category: "HR Tech · AI CRM",
    highlightMetric: "10-stage pipeline · AI JD & matching",
    liveUrl: "https://site-c1e0c3fdf57c49a38164d1402c1e41d6.freebuff.page/#6",
    summary:
      "An end-to-end recruitment operating system covering client intake, AI job description drafting, resume parsing, semantic candidate matching, shortlisting, and placement tracking.",
    challenge:
      "Recruitment agencies lost days manually screening resumes, formatting candidate profiles, and tracking interview feedback across disconnected spreadsheets and email threads.",
    solution:
      "We built a 10-stage recruitment CRM with AI-assisted JD generation, structured resume extraction, automated candidate-to-role scoring, client submission portals, and placement fee tracking.",
    results: [
      "10-stage workflow from client intake to verified placement",
      "AI resume extraction and ranked candidate shortlisting",
      "Dedicated client submission and interview feedback loop",
      "Interactive 18-screen product architecture and PDF export",
    ],
    services: [
      "enterprise-software",
      "ai-development",
      "ui-ux-design",
      "api-development",
    ],
    tech: [
      "React",
      "TypeScript",
      "AI Matching",
      "Node.js",
      "PostgreSQL",
    ],
    legacyMetrics: [
      "Time to shortlist",
      "Match-score precision",
      "Client feedback turnaround",
      "Placements per recruiter",
    ],
    legacyFlow: [
      "A client intake becomes a structured job description.",
      "Resumes are parsed into skills and experience.",
      "Candidates are scored and shortlisted for human review.",
      "The recruiter submits, collects feedback, and tracks the placement.",
    ],
    legacyFaqs: [
      {
        question: "What does the 10-stage pipeline cover?",
        answer:
          "Client intake, AI job description, resume extraction, semantic matching, shortlisting, client submission, interviews, feedback, offer, and placement.",
      },
      {
        question: "How does AI matching work?",
        answer:
          "Resumes are parsed into structured skills and experience, then scored against the role. A recruiter reviews every shortlist before it reaches the client.",
      },
      {
        question: "Can it handle client submissions?",
        answer:
          "Yes. Shortlists, feedback, interview stages, and placements share one record, so the client and recruiter see the same status.",
      },
      {
        question: "What is the stack?",
        answer:
          "React, TypeScript, Node.js, PostgreSQL, and an AI matching service with human review.",
      },
    ],
    year: "2026",
  },
  {
    slug: "medstaff-global-portal",
    title: "MedStaff Global — Specialized Medical HR Portal",
    client: "MedStaff Global",
    category: "Healthcare · Talent Portal",
    highlightMetric: "5 clinical verticals · Credentialed",
    liveUrl: "https://medstaffgolobal.netlify.app/",
    summary:
      "A specialized medical recruitment and academy portal connecting hospitals with verified professionals across Medical Physics, Biomedical Engineering, Nursing & ICU, Paramedical, and QA.",
    challenge:
      "Healthcare institutions struggled to verify specialized clinical credentials quickly, while niche medical talent lacked a dedicated portal tailored to hospital compliance standards.",
    solution:
      "We designed a clinical recruitment platform with structured role sourcing, credential verification workflows, an integrated training academy section, and streamlined hospital hiring pipelines.",
    results: [
      "Structured sourcing across 5 specialized clinical disciplines",
      "Built-in credential verification and hospital compliance workflows",
      "Integrated clinical academy courses alongside active job matching",
      "Clean, responsive web portal built for global healthcare teams",
    ],
    services: [
      "web-development",
      "ui-ux-design",
      "software-development",
      "seo",
    ],
    tech: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Netlify",
    ],
    legacyMetrics: [
      "Credentialed candidates",
      "Time to shortlist",
      "Hospital approvals",
      "Repeat placements",
    ],
    legacyFlow: [
      "A candidate builds a verified clinical profile.",
      "Documents and references are checked.",
      "The hospital receives a shortlist by vertical.",
      "The placement and onboarding are tracked in the portal.",
    ],
    legacyFaqs: [
      {
        question: "Which clinical verticals does it cover?",
        answer:
          "Medical physics, biomedical engineering, nursing and ICU, and paramedical and QA roles, with a separate pathway for each.",
      },
      {
        question: "How are credentials verified?",
        answer:
          "Documents, references, and compliance checks are collected in the portal before a candidate is submitted to a hospital.",
      },
      {
        question: "Who uses the portal?",
        answer:
          "Hospitals and academies post requirements, candidates build a verified profile, and the MedStaff team manages shortlists and placements.",
      },
      {
        question: "What is the stack?",
        answer:
          "React, Next.js, TypeScript, Tailwind CSS, and a role-based portal deployed on Netlify.",
      },
      {
        question: "Does the portal support multiple hospitals and academies?",
        answer:
          "Yes. Each hospital sees only its own requisitions and shortlists, while the MedStaff team manages the shared candidate pool, credential records, and compliance trail.",
      },
    ],
    year: "2025",
  },
  {
    slug: "mentoos-d2c-apparel",
    title: "Mentoos — D2C Men's Apparel E-Commerce Storefront",
    client: "Mentoos (Kanpur, India)",
    category: "D2C · E-Commerce",
    highlightMetric: "Full catalog · Promo & bag flow",
    liveUrl: "https://mentoos.in",
    summary:
      "A high-speed D2C men's clothing storefront featuring multi-category merchandising, coupon and discount engines, mobile-first navigation, and streamlined checkout.",
    challenge:
      "The brand needed a direct-to-consumer storefront capable of merchandising diverse categories—from chinos and tees to kurta sets and Nehru jackets—with fast mobile browsing and promo support.",
    solution:
      "We built a conversion-focused D2C storefront with category filtering, dynamic discount badges, promotional coupon rules, and a mobile-first bottom navigation bar.",
    results: [
      "Live D2C storefront serving Indian apparel shoppers",
      "Category merchandising across 6+ core men's apparel lines",
      "Integrated promo code engine and friction-free Add-to-Bag flow",
      "Mobile-first shopping UX optimized for Indian bandwidth",
    ],
    services: [
      "ecommerce-development",
      "web-development",
      "ui-ux-design",
      "digital-marketing",
    ],
    tech: [
      "Next.js",
      "E-Commerce",
      "Tailwind CSS",
      "Checkout & Promos",
    ],
    legacyMetrics: [
      "Mobile conversion rate",
      "Checkout completion",
      "Organic sessions",
      "Return and COD rate",
    ],
    legacyFlow: [
      "A shopper lands on a category page built for search.",
      "Product cards carry price, fabric, and size.",
      "Checkout supports UPI and cash on delivery.",
      "Orders flow to fulfilment with campaign codes tracked.",
    ],
    legacyFaqs: [
      {
        question: "What was built for Mentoos?",
        answer:
          "A mobile-first D2C storefront with a product catalogue, cart and checkout, UPI and cash-on-delivery options, campaign codes, and SEO-ready category pages.",
      },
      {
        question: "How is the brand carried across the store?",
        answer:
          "The identity, photography, product cards, packaging, and campaign creative share one type and colour system, so the store and social feed feel like one brand.",
      },
      {
        question: "Does it support Indian payments and delivery?",
        answer:
          "Yes. The checkout supports UPI and cash on delivery, with shipping and return information on the product and order pages.",
      },
      {
        question: "What is the stack?",
        answer:
          "Next.js, a commerce backend, Tailwind CSS, and analytics for campaign and checkout measurement.",
      },
    ],
    year: "2025",
  },
];

export const FEATURED_PROJECTS = PROJECTS.slice(0, 4);

export function getProject(slug: string): PortfolioProject | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return PROJECTS.map((project) => project.slug);
}
