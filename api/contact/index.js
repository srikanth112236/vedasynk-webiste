const crypto = require("crypto");
const { query, ensureLeadSchema } = require("../shared/db");
const { jsonRes, getClientIp, getUserAgent } = require("../shared/http");
const {
  classifyEmailType,
  sanitizeProjectDetails,
  computeLeadQualification,
} = require("../shared/lead-qualify");

const RATE_LIMIT_MAX = 8;
const RATE_LIMIT_WINDOW_MINUTES = 10;

function normalizeDialCode(raw) {
  const s = String(raw || "+91").trim();
  if (/^\+\d{1,4}$/.test(s)) return s;
  const digits = s.replace(/\D/g, "");
  return digits ? `+${digits}` : "+91";
}

function sanitizeAttribution(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const allowed = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
    "ai_source",
    "initial_referrer",
    "landing_page",
    "gclid",
    "fbclid",
  ];
  const out = {};
  for (const key of allowed) {
    const val = raw[key];
    if (val != null && String(val).trim()) {
      out[key] = String(val).trim().slice(0, 200);
    }
  }
  return out;
}

module.exports = async function (context, req) {
  try {
    await ensureLeadSchema();

    const body = req.body || {};
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const company = String(body.company || "").trim().slice(0, 120);
    const phone = String(body.phone || "").replace(/\D/g, "");
    const countryCode = normalizeDialCode(body.countryCode);
    const serviceInterest = String(body.serviceInterest || "").trim().slice(0, 120);
    const heardFrom = String(body.heardFrom || "").trim().slice(0, 120);
    const projectType = String(body.projectType || "").trim().slice(0, 60);
    const budget = String(body.budget || "").trim().slice(0, 60);
    const timeline = String(body.timeline || "").trim().slice(0, 60);
    const projectDetails = sanitizeProjectDetails(body.projectDetails);
    const attribution = sanitizeAttribution(body.attribution);
    const message = String(body.message || "").trim();
    const page = String(body.page || "/contact").trim().slice(0, 200);
    const source = String(body.source || "vedasynk_website").trim().slice(0, 80);
    const companyWebsite = String(body.companyWebsite || "").trim();
    const clientIp = getClientIp(req);

    // Honeypot triggered: silently accept without writing to DB
    if (companyWebsite) {
      context.res = jsonRes(200, {
        success: true,
        message:
          "Thank you! Your message has been sent. Our team will get back to you soon.",
      });
      return;
    }

    if (
      name.length < 2 ||
      name.length > 80 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      phone.length < 7 ||
      phone.length > 15 ||
      !serviceInterest ||
      message.length < 10 ||
      message.length > 4000
    ) {
      context.res = jsonRes(400, {
        success: false,
        error: "Please check your name, email, phone, and message fields.",
        message: "Please check your name, email, phone, and message fields.",
      });
      return;
    }

    const emailType = classifyEmailType(email);
    if (emailType === "disposable") {
      context.res = jsonRes(400, {
        success: false,
        error: "Please use a real work or personal email address.",
        message: "Please use a real work or personal email address.",
      });
      return;
    }

    // DB-backed per-IP rate limit (serverless safe)
    if (clientIp) {
      const rateRes = await query(
        `SELECT COUNT(*)::int AS cnt
         FROM leads
         WHERE ip_address = $1
           AND created_at >= NOW() - ($2::int * INTERVAL '1 minute')`,
        [clientIp, RATE_LIMIT_WINDOW_MINUTES],
      );
      if ((rateRes.rows[0]?.cnt || 0) >= RATE_LIMIT_MAX) {
        context.res = jsonRes(429, {
          success: false,
          error: "Too many submissions. Please wait a few minutes and try again.",
          message:
            "Too many submissions. Please wait a few minutes and try again.",
        });
        return;
      }
    }

    // Detect duplicate lead from same email or phone within last 24 hours
    const dupRes = await query(
      `SELECT id
       FROM leads
       WHERE (email = $1 OR phone = $2)
         AND created_at >= NOW() - INTERVAL '24 hours'
       ORDER BY created_at DESC
       LIMIT 1`,
      [email, phone],
    );
    const duplicateOf = dupRes.rows[0]?.id || null;
    const isDuplicate = Boolean(duplicateOf);

    const { score, priority } = computeLeadQualification({
      emailType,
      company,
      budget,
      timeline,
      message,
      projectDetails,
      isDuplicate,
    });

    const leadId = crypto.randomUUID();

    await query(
      `INSERT INTO leads (
         id, name, email, company, country_code, phone,
         service_interest, heard_from, message, page, source,
         project_type, budget, timeline, email_type, lead_score,
         project_details, attribution, status, priority,
         is_duplicate, duplicate_of, ip_address, user_agent
       ) VALUES (
         $1, $2, $3, $4, $5, $6,
         $7, $8, $9, $10, $11,
         $12, $13, $14, $15, $16,
         $17::jsonb, $18::jsonb, 'new', $19,
         $20, $21, $22, $23
       )`,
      [
        leadId,
        name,
        email,
        company,
        countryCode,
        phone,
        serviceInterest,
        heardFrom,
        message,
        page,
        source,
        projectType,
        budget,
        timeline,
        emailType,
        score,
        JSON.stringify(projectDetails),
        JSON.stringify(attribution),
        priority,
        isDuplicate,
        duplicateOf,
        clientIp,
        getUserAgent(req),
      ],
    );

    const summaryBits = [
      projectType || serviceInterest,
      budget || null,
      timeline || null,
      `score ${score}/100`,
    ]
      .filter(Boolean)
      .join(" · ");

    await query(
      `INSERT INTO lead_activities (id, lead_id, actor_email, action, detail)
       VALUES ($1, $2, 'system', 'created', $3)`,
      [
        crypto.randomUUID(),
        leadId,
        isDuplicate
          ? `Submitted via ${page} (${summaryBits}; duplicate of ${duplicateOf})`
          : `Submitted via ${page} (${summaryBits})`,
      ],
    );

    context.res = jsonRes(200, {
      success: true,
      message: isDuplicate
        ? "Thank you! We received your follow-up message and linked it to your recent inquiry."
        : "Thank you! Your brief has been sent. Our team will review it and reply shortly.",
      data: {
        id: leadId,
        status: "new",
        priority,
        score,
        duplicate: isDuplicate,
      },
    });
  } catch (err) {
    context.log.error("[contact]", err);
    context.res = jsonRes(500, {
      success: false,
      error: "Unable to process request",
      message:
        "Something went wrong while sending your message. Please try again.",
    });
  }
};
