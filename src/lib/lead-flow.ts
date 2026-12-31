export type ProjectTrackId =
  | "website"
  | "mvp-saas"
  | "ai-agent"
  | "mobile-app"
  | "brand-seo"
  | "custom-enterprise";

export type QuestionType = "single" | "multi" | "url";

export type TrackQuestion = {
  id: string;
  label: string;
  type: QuestionType;
  placeholder?: string;
  options?: string[];
  required?: boolean;
};

export type ProjectTrack = {
  id: ProjectTrackId;
  label: string;
  shortLabel: string;
  description: string;
  defaultServiceInterest: string;
  messagePlaceholder: string;
  questions: TrackQuestion[];
};

export const PROJECT_TRACKS: ProjectTrack[] = [
  {
    id: "website",
    label: "Website",
    shortLabel: "Website",
    description: "Marketing site, landing page, or redesign",
    defaultServiceInterest: "Web Development",
    messagePlaceholder:
      "Share your business goals, pages you need, or any websites you like…",
    questions: [
      {
        id: "build_type",
        label: "Is this a new site or a redesign?",
        type: "single",
        options: ["New website", "Redesign existing", "Landing page", "E-commerce store"],
        required: true,
      },
      {
        id: "page_count",
        label: "Approximate size",
        type: "single",
        options: ["1–5 pages", "6–15 pages", "15+ pages", "Not sure"],
      },
      {
        id: "addons",
        label: "Anything else included?",
        type: "multi",
        options: ["SEO setup", "CMS / Blog", "Copywriting", "Custom animations", "Lead CRM"],
      },
      {
        id: "current_url",
        label: "Current website URL (optional)",
        type: "url",
        placeholder: "https://yourcompany.com",
      },
    ],
  },
  {
    id: "mvp-saas",
    label: "MVP / SaaS",
    shortLabel: "MVP / SaaS",
    description: "Startup launch, web app, or multi-tenant product",
    defaultServiceInterest: "MVP Development",
    messagePlaceholder:
      "What problem does your product solve, and what must v1 do on day one?",
    questions: [
      {
        id: "stage",
        label: "Where are you right now?",
        type: "single",
        options: ["Idea only", "Wireframes / Figma", "Prototype / No-code", "Existing codebase"],
        required: true,
      },
      {
        id: "model",
        label: "Who is it for?",
        type: "single",
        options: ["B2B SaaS", "B2C App", "Marketplace", "Internal team"],
      },
      {
        id: "core_features",
        label: "Core capabilities needed",
        type: "multi",
        options: ["Auth & roles", "Payments / billing", "Admin panel", "AI features", "Integrations"],
      },
    ],
  },
  {
    id: "ai-agent",
    label: "AI Agent / Voice",
    shortLabel: "AI / Voice",
    description: "AI receptionist, automation, or RAG assistant",
    defaultServiceInterest: "AI Solutions",
    messagePlaceholder:
      "Describe the workflow or call volume you want AI to handle…",
    questions: [
      {
        id: "use_case",
        label: "Primary AI use case",
        type: "single",
        options: [
          "AI voice receptionist",
          "Customer support bot",
          "Workflow automation",
          "RAG / knowledge assistant",
        ],
        required: true,
      },
      {
        id: "channels",
        label: "Channels / tools involved",
        type: "multi",
        options: ["Phone calls", "WhatsApp", "Website chat", "Calendar booking", "CRM / ERP"],
      },
      {
        id: "monthly_volume",
        label: "Expected monthly volume",
        type: "single",
        options: ["Under 500", "500–2,000", "2,000–10,000", "10,000+"],
      },
    ],
  },
  {
    id: "mobile-app",
    label: "Mobile App",
    shortLabel: "Mobile App",
    description: "iOS, Android, or cross-platform product",
    defaultServiceInterest: "Mobile App Development",
    messagePlaceholder:
      "Walk us through the core user flow and key screens you envision…",
    questions: [
      {
        id: "platform",
        label: "Target platforms",
        type: "single",
        options: ["Both iOS & Android", "Android only", "iOS only", "Not sure yet"],
        required: true,
      },
      {
        id: "backend_status",
        label: "Backend / API status",
        type: "single",
        options: ["Need full backend", "Already have APIs", "Web + Mobile together"],
      },
      {
        id: "app_category",
        label: "App category",
        type: "multi",
        options: ["Booking / scheduling", "Delivery / tracking", "Community / social", "Commerce", "Operations"],
      },
    ],
  },
  {
    id: "brand-seo",
    label: "Brand, UX & SEO",
    shortLabel: "Brand & SEO",
    description: "Identity, UI/UX redesign, or organic growth",
    defaultServiceInterest: "Branding",
    messagePlaceholder:
      "Tell us what feels weak today — brand, conversions, or search traffic…",
    questions: [
      {
        id: "focus",
        label: "What do you want to focus on?",
        type: "multi",
        options: ["Logo & brand identity", "UI/UX redesign", "Technical & local SEO", "GEO / AI search", "Launch pack"],
        required: true,
      },
      {
        id: "market",
        label: "Primary target market",
        type: "single",
        options: ["Bangalore / India", "US / UK / Global", "Both India & Global"],
      },
      {
        id: "current_url",
        label: "Website or social URL (optional)",
        type: "url",
        placeholder: "https://yourcompany.com",
      },
    ],
  },
  {
    id: "custom-enterprise",
    label: "Custom / Enterprise",
    shortLabel: "Enterprise",
    description: "Internal ops platform, CRM/ATS, or APIs",
    defaultServiceInterest: "Enterprise Software",
    messagePlaceholder:
      "Outline the manual process or legacy system you want to replace…",
    questions: [
      {
        id: "system_type",
        label: "What type of system?",
        type: "single",
        options: ["Custom CRM / ATS", "Operations dashboard", "API / integrations", "Legacy modernization"],
        required: true,
      },
      {
        id: "team_size",
        label: "Expected user / team size",
        type: "single",
        options: ["1–20 users", "20–100 users", "100–500 users", "500+ users"],
      },
      {
        id: "compliance",
        label: "Key requirements",
        type: "multi",
        options: ["Role-based access", "Audit logs", "Multi-tenant", "Data migration", "SLA / support"],
      },
    ],
  },
];

export const BUDGET_OPTIONS = {
  INR: ["Under ₹2L", "₹2L – ₹5L", "₹5L – ₹10L", "₹10L+", "Not sure yet"],
  USD: ["Under $3k", "$3k – $8k", "$8k – $20k", "$20k+", "Not sure yet"],
} as const;

export const TIMELINE_OPTIONS = [
  "ASAP (2–4 weeks)",
  "1–2 months",
  "3+ months",
  "Just exploring",
] as const;

export const HEARD_FROM_OPTIONS = [
  "Google",
  "ChatGPT / AI",
  "LinkedIn",
  "Instagram",
  "Referral",
  "Other",
] as const;

export function getProjectTrack(id: string | undefined | null): ProjectTrack | undefined {
  return PROJECT_TRACKS.find((t) => t.id === id);
}

const DOMAIN_TYPOS: Record<string, string> = {
  "gmial.com": "gmail.com",
  "gmal.com": "gmail.com",
  "gmaill.com": "gmail.com",
  "gmail.co": "gmail.com",
  "gmail.con": "gmail.com",
  "gnail.com": "gmail.com",
  "yaho.com": "yahoo.com",
  "yahooo.com": "yahoo.com",
  "yhoo.com": "yahoo.com",
  "yahoo.con": "yahoo.com",
  "hotmial.com": "hotmail.com",
  "hotmal.com": "hotmail.com",
  "hotnail.com": "hotmail.com",
  "outlok.com": "outlook.com",
  "outllok.com": "outlook.com",
  "outlook.con": "outlook.com",
  "icoud.com": "icloud.com",
  "iclould.com": "icloud.com",
  "protonmial.com": "protonmail.com",
};

const PERSONAL_DOMAINS = new Set([
  "gmail.com",
  "googlemail.com",
  "yahoo.com",
  "yahoo.in",
  "yahoo.co.in",
  "hotmail.com",
  "outlook.com",
  "live.com",
  "icloud.com",
  "me.com",
  "aol.com",
  "proton.me",
  "protonmail.com",
  "zoho.com",
  "rediffmail.com",
]);

const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com",
  "tempmail.com",
  "temp-mail.org",
  "guerrillamail.com",
  "guerrillamail.info",
  "10minutemail.com",
  "throwawaymail.com",
  "yopmail.com",
  "trashmail.com",
  "sharklasers.com",
  "getnada.com",
  "fakeinbox.com",
  "dispostable.com",
  "maildrop.cc",
]);

export function suggestEmailCorrection(email: string): string | null {
  const e = email.trim().toLowerCase();
  const at = e.lastIndexOf("@");
  if (at === -1) return null;
  const local = e.slice(0, at);
  const domain = e.slice(at + 1);
  const fix = DOMAIN_TYPOS[domain];
  if (!fix) return null;
  return `${local}@${fix}`;
}

export function isDisposableEmail(email: string): boolean {
  const e = email.trim().toLowerCase();
  const at = e.lastIndexOf("@");
  if (at === -1) return false;
  return DISPOSABLE_DOMAINS.has(e.slice(at + 1));
}

export function classifyEmailType(email: string): "work" | "personal" | "disposable" {
  const e = email.trim().toLowerCase();
  const at = e.lastIndexOf("@");
  if (at === -1) return "personal";
  const domain = e.slice(at + 1);
  if (DISPOSABLE_DOMAINS.has(domain)) return "disposable";
  if (PERSONAL_DOMAINS.has(domain)) return "personal";
  return "work";
}

export function sanitizeUrlInput(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(trimmed)) return `https://${trimmed}`;
  return trimmed;
}
