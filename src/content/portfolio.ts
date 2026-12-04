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
