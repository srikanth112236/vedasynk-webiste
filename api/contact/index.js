const SELLBIRD_FORMS_API_URL = (
  (process.env.SELLBIRD_FORMS_API_URL || "").trim() ||
  "https://api.vedasynk.com"
).replace(/\/+$/, "");

const LEAD_ORIGIN =
  (process.env.LEAD_ORIGIN || "").trim() ||
  (process.env.NEXT_PUBLIC_SITE_URL || "").trim() ||
  "https://vedasynk.com";

function jsonRes(status, body) {
  return {
    status,
    headers: { "Content-Type": "application/json" },
    body,
  };
}

function normalizeDialCode(raw) {
  const s = String(raw || "+91").trim();
  if (/^\+\d{1,4}$/.test(s)) return s;
  const digits = s.replace(/\D/g, "");
  return digits ? `+${digits}` : "+91";
}

module.exports = async function (context, req) {
  try {
    const body = req.body || {};
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const company = String(body.company || "").trim();
    const phone = String(body.phone || "").replace(/\D/g, "");
    const countryCode = normalizeDialCode(body.countryCode);
    const serviceInterest = String(body.serviceInterest || "").trim();
    const heardFrom = String(body.heardFrom || "").trim().slice(0, 120);
    const attr =
      body.attribution && typeof body.attribution === "object"
        ? body.attribution
        : null;
    const message = String(body.message || "").trim();
    const page = String(body.page || "/contact").trim();
    const source = String(body.source || "vedasynk_website").trim();
    const companyWebsite = String(body.companyWebsite || "").trim();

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

    const attrParts = [];
    if (heardFrom) attrParts.push(`heard_from=${heardFrom}`);
    if (attr) {
      for (const key of [
        "utm_source",
        "utm_medium",
        "utm_campaign",
        "ai_source",
        "initial_referrer",
        "landing_page",
        "gclid",
      ]) {
        const val = attr[key];
        if (val) attrParts.push(`${key}=${String(val).trim().slice(0, 120)}`);
      }
    }
    const enrichedMessage =
      attrParts.length > 0
        ? `${message}\n\n[Attribution: ${attrParts.join(" | ")}]`
        : message;

    const payload = {
      name,
      email,
      company,
      countryCode,
      phone,
      serviceInterest,
      message: enrichedMessage,
      page,
      source,
      companyWebsite: "",
    };

    const targetUrl = `${SELLBIRD_FORMS_API_URL}/api/leads`;
    const upstream = await fetch(targetUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: LEAD_ORIGIN,
      },
      body: JSON.stringify(payload),
    });

    const rawText = await upstream.text().catch(() => "");
    let json = null;
    try {
      json = rawText ? JSON.parse(rawText) : null;
    } catch {
      json = null;
    }

    if (!upstream.ok || (json && json.success === false)) {
      const msg =
        (json && (json.message || json.error)) ||
        `Lead API (${targetUrl}) returned ${upstream.status}`;
      context.res = jsonRes(502, {
        success: false,
        error: msg,
        message: msg,
        upstreamStatus: upstream.status,
      });
      return;
    }

    context.res = jsonRes(200, {
      success: true,
      message:
        (json && json.message) ||
        "Thank you! Your message has been sent. Our team will get back to you soon.",
      data: json,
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
