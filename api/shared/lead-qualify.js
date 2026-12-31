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

function classifyEmailType(email) {
  const e = String(email || "").trim().toLowerCase();
  const at = e.lastIndexOf("@");
  if (at === -1) return "personal";
  const domain = e.slice(at + 1);
  if (DISPOSABLE_DOMAINS.has(domain)) return "disposable";
  if (PERSONAL_DOMAINS.has(domain)) return "personal";
  return "work";
}

function sanitizeProjectDetails(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const out = {};
  const entries = Object.entries(raw).slice(0, 12);
  for (const [k, v] of entries) {
    const key = String(k || "")
      .trim()
      .replace(/[^a-zA-Z0-9_-]/g, "")
      .slice(0, 40);
    if (!key) continue;
    if (Array.isArray(v)) {
      const cleaned = v
        .map((item) => String(item || "").trim().slice(0, 80))
        .filter(Boolean)
        .slice(0, 10);
      if (cleaned.length > 0) out[key] = cleaned;
    } else if (v != null && String(v).trim()) {
      out[key] = String(v).trim().slice(0, 200);
    }
  }
  return out;
}

/**
 * Compute deterministic lead quality score (0–100) and initial CRM priority.
 */
function computeLeadQualification({
  emailType,
  company,
  budget,
  timeline,
  message,
  projectDetails,
  isDuplicate,
}) {
  let score = 20;

  // Email quality
  if (emailType === "work") score += 20;
  else if (emailType === "personal") score += 8;

  // Company provided
  if (company && company.trim().length >= 2) score += 8;

  // Budget signal
  const b = String(budget || "").toLowerCase();
  if (b.includes("10l+") || b.includes("$20k+")) score += 25;
  else if (b.includes("5l") || b.includes("$8k")) score += 20;
  else if (b.includes("2l") || b.includes("$3k")) score += 12;
  else if (b.includes("under")) score += 5;

  // Timeline urgency
  const t = String(timeline || "").toLowerCase();
  if (t.includes("asap") || t.includes("2–4")) score += 18;
  else if (t.includes("1–2")) score += 12;
  else if (t.includes("3+")) score += 7;
  else if (t.includes("exploring")) score += 2;

  // Detail completeness
  const detailCount = Object.keys(projectDetails || {}).length;
  score += Math.min(8, detailCount * 2);

  if (message && message.trim().length >= 60) score += 5;
  if (isDuplicate) score -= 10;

  score = Math.max(0, Math.min(100, Math.round(score)));

  let priority = "medium";
  if (score >= 70) priority = "high";
  else if (score < 42) priority = "low";

  return { score, priority };
}

module.exports = {
  classifyEmailType,
  sanitizeProjectDetails,
  computeLeadQualification,
};
