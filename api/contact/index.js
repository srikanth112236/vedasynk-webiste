const crypto = require("crypto");
const { query } = require("../shared/db");
const { jsonRes, getClientIp, getUserAgent } = require("../shared/http");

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
    const body = req.body || {};
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const company = String(body.company || "").trim().slice(0, 120);
    const phone = String(body.phone || "").replace(/\D/g, "");
    const countryCode = normalizeDialCode(body.countryCode);
    const serviceInterest = String(body.serviceInterest || "").trim().slice(0, 120);
    const heardFrom = String(body.heardFrom || "").trim().slice(0, 120);
    const attribution = sanitizeAttribution(body.attribution);
    const message = String(body.message || "").trim();
    const page = String(body.page || "/contact").trim().slice(0, 200);
    const source = String(body.source || "vedasynk_website").trim().slice(0, 80);
    const companyWebsite = String(body.companyWebsite || "").trim();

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
    const leadId = crypto.randomUUID();

    await query(
      `INSERT INTO leads (
         id, name, email, company, country_code, phone,
         service_interest, heard_from, message, page, source,
         attribution, status, priority, is_duplicate, duplicate_of,
         ip_address, user_agent
       ) VALUES (
         $1, $2, $3, $4, $5, $6,
         $7, $8, $9, $10, $11,
         $12::jsonb, 'new', 'medium', $13, $14,
         $15, $16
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
        JSON.stringify(attribution),
        isDuplicate,
        duplicateOf,
        getClientIp(req),
        getUserAgent(req),
      ],
    );

    await query(
      `INSERT INTO lead_activities (id, lead_id, actor_email, action, detail)
       VALUES ($1, $2, 'system', 'created', $3)`,
      [
        crypto.randomUUID(),
        leadId,
        isDuplicate
          ? `Submitted via ${page} (possible duplicate of ${duplicateOf})`
          : `Submitted via ${page}`,
      ],
    );

    context.res = jsonRes(200, {
      success: true,
      message: isDuplicate
        ? "Thank you! We received your follow-up message and linked it to your recent inquiry."
        : "Thank you! Your message has been sent. Our team will get back to you soon.",
      data: {
        id: leadId,
        status: "new",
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
