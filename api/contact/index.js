const LEAD_API_URL =
  (process.env.LEAD_API_URL || "").trim() ||
  "https://api.steyzi.com/api/public/website/vedasynk-lead";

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

    const payload = {
      name,
      email,
      company,
      countryCode,
      phone,
      serviceInterest,
      message,
      page,
      source,
      companyWebsite: "",
    };

    const upstream = await fetch(LEAD_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: LEAD_ORIGIN,
      },
      body: JSON.stringify(payload),
    });

    const rawText = await upstream.text().catch(() => "");
    let upstreamJson = null;
    try {
      upstreamJson = rawText ? JSON.parse(rawText) : null;
    } catch {
      upstreamJson = null;
    }

    if (!upstream.ok) {
      const msg =
        (upstreamJson && (upstreamJson.message || upstreamJson.error)) ||
        `Lead API returned ${upstream.status}`;
      context.res = jsonRes(502, {
        success: false,
        error: msg,
        message: msg,
        upstreamStatus: upstream.status,
      });
      return;
    }

    if (upstreamJson && upstreamJson.success === false) {
      const msg =
        upstreamJson.message ||
        "Something went wrong while sending your message. Please try again.";
      context.res = jsonRes(422, {
        success: false,
        error: msg,
        message: msg,
        data: upstreamJson.data,
      });
      return;
    }

    context.res = jsonRes(200, {
      success: true,
      message:
        (upstreamJson && upstreamJson.message) ||
        "Thank you! Your message has been sent. Our team will get back to you soon.",
      data: upstreamJson && upstreamJson.data,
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
