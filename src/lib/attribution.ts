export type FirstTouchAttribution = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  initial_referrer?: string;
  landing_page?: string;
  ai_source?: string;
};

const STORAGE_KEY = "vs_first_touch_v1";

const IGNORED_REFERRER_HOSTS = [
  "vedasynk.com",
  "www.vedasynk.com",
  "localhost",
  "127.0.0.1",
  "accounts.google.com",
  "checkout.stripe.com",
];

const AI_REFERRER_MAP: Array<[string, string]> = [
  ["chatgpt.com", "chatgpt"],
  ["chat.openai.com", "chatgpt"],
  ["perplexity.ai", "perplexity"],
  ["claude.ai", "claude"],
  ["gemini.google.com", "gemini"],
  ["copilot.microsoft.com", "copilot"],
  ["you.com", "you"],
];

function cleanParam(value: string | null): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim().toLowerCase().slice(0, 120);
  return trimmed || undefined;
}

function getExternalReferrerHost(referrer: string): string | undefined {
  if (!referrer) return undefined;
  try {
    const host = new URL(referrer).hostname.toLowerCase();
    if (
      IGNORED_REFERRER_HOSTS.some(
        (ignored) => host === ignored || host.endsWith(`.${ignored}`),
      )
    ) {
      return undefined;
    }
    return host;
  } catch {
    return undefined;
  }
}

function detectAiSource(host?: string): string | undefined {
  if (!host) return undefined;
  const match = AI_REFERRER_MAP.find(
    ([domain]) => host === domain || host.endsWith(`.${domain}`),
  );
  return match?.[1];
}

function readStored(): FirstTouchAttribution | null {
  if (typeof window === "undefined") return null;
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ||
      window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as FirstTouchAttribution;
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

function writeStored(data: FirstTouchAttribution) {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(data);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    window.sessionStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // Ignore storage failures in restricted browsing modes.
  }
}

/** Capture first-touch UTM, referrer, landing page, and AI source once per visitor. */
export function captureFirstTouchAttribution(): FirstTouchAttribution | null {
  if (typeof window === "undefined") return null;
  const existing = readStored();
  if (existing) return existing;

  const params = new URLSearchParams(window.location.search);
  const referrerHost = getExternalReferrerHost(document.referrer);
  const aiSource = detectAiSource(referrerHost);

  const data: FirstTouchAttribution = {
    utm_source: cleanParam(params.get("utm_source")),
    utm_medium: cleanParam(params.get("utm_medium")),
    utm_campaign: cleanParam(params.get("utm_campaign")),
    utm_term: cleanParam(params.get("utm_term")),
    utm_content: cleanParam(params.get("utm_content")),
    gclid: cleanParam(params.get("gclid")),
    initial_referrer: referrerHost,
    landing_page: window.location.pathname || "/",
    ai_source: aiSource,
  };

  // Drop empty keys to keep payloads small.
  const compact = Object.fromEntries(
    Object.entries(data).filter(([, v]) => Boolean(v)),
  ) as FirstTouchAttribution;

  writeStored(compact);
  return compact;
}

export function getFirstTouchAttribution(): FirstTouchAttribution {
  return readStored() ?? captureFirstTouchAttribution() ?? {};
}

/** Append first-touch UTM parameters to outbound Calendly links for booking attribution. */
export function decorateCalendlyUrl(href: string): string {
  try {
    const url = new URL(href);
    if (!url.hostname.toLowerCase().includes("calendly.com")) return href;

    const attr = getFirstTouchAttribution();
    const source =
      attr.utm_source ||
      (attr.ai_source ? attr.ai_source : undefined) ||
      attr.initial_referrer ||
      "vedasynk.com";
    const medium =
      attr.utm_medium ||
      (attr.ai_source ? "ai_referral" : attr.initial_referrer ? "referral" : "direct");

    if (!url.searchParams.has("utm_source")) {
      url.searchParams.set("utm_source", source);
    }
    if (!url.searchParams.has("utm_medium")) {
      url.searchParams.set("utm_medium", medium);
    }
    if (attr.utm_campaign && !url.searchParams.has("utm_campaign")) {
      url.searchParams.set("utm_campaign", attr.utm_campaign);
    }
    if (attr.utm_term && !url.searchParams.has("utm_term")) {
      url.searchParams.set("utm_term", attr.utm_term);
    }
    if (!url.searchParams.has("utm_content") && typeof window !== "undefined") {
      url.searchParams.set("utm_content", window.location.pathname || "/");
    }

    return url.toString();
  } catch {
    return href;
  }
}

export function formatAttributionSummary(
  attr: FirstTouchAttribution,
  heardFrom?: string,
): string {
  const parts: string[] = [];
  if (heardFrom?.trim()) parts.push(`heard_from=${heardFrom.trim()}`);
  if (attr.utm_source) parts.push(`utm_source=${attr.utm_source}`);
  if (attr.utm_medium) parts.push(`utm_medium=${attr.utm_medium}`);
  if (attr.utm_campaign) parts.push(`utm_campaign=${attr.utm_campaign}`);
  if (attr.ai_source) parts.push(`ai_source=${attr.ai_source}`);
  if (attr.initial_referrer) parts.push(`referrer=${attr.initial_referrer}`);
  if (attr.landing_page) parts.push(`landing=${attr.landing_page}`);
  if (attr.gclid) parts.push(`gclid=${attr.gclid}`);
  return parts.join(" | ");
}
