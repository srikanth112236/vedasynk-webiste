const LEAD_API_URL =
  (process.env.LEAD_API_URL || "").trim() ||
  "https://api.steyzi.com/api/public/website/vedasynk-lead";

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

async function postLead(url, payload) {
  const upstream = await fetch(url, {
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

  const ok = upstream.ok && !(json && json.success === false);
  return {
    ok,
    status: upstream.status,
    json,
    message:
      (json && (json.message || json.error)) ||
      `Lead API (${url}) returned ${upstream.status}`,
  };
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

    const [steyziRes, sellbirdRes] = await Promise.allSettled([
      postLead(LEAD_API_URL, payload),
      postLead(`${SELLBIRD_FORMS_API_URL}/api/leads`, payload),
    ]);

    const steyziOk =
      steyziRes.status === "fulfilled" && steyziRes.value.ok;
    const sellbirdOk =
      sellbirdRes.status === "fulfilled" && sellbirdRes.value.ok;

    if (!steyziOk) {
      context.log.warn(
        "[contact] Steyzi failed:",
        steyziRes.status === "fulfilled"
          ? steyziRes.value.message
          : steyziRes.reason,
      );
    }
    if (!sellbirdOk) {
      context.log.warn(
        "[contact] Sellbird failed:",
        sellbirdRes.status === "fulfilled"
          ? sellbirdRes.value.message
          : sellbirdRes.reason,
      );
    }

    if (!steyziOk && !sellbirdOk) {
      const msg =
        (steyziRes.status === "fulfilled" && steyziRes.value.message) ||
        (sellbirdRes.status === "fulfilled" && sellbirdRes.value.message) ||
        "Unable to submit lead right now.";
      context.res = jsonRes(502, {
        success: false,
        error: msg,
        message: msg,
      });
      return;
    }

    const steyziData =
      steyziOk && steyziRes.value.json ? steyziRes.value.json : null;
    const sellbirdData =
      sellbirdOk && sellbirdRes.value.json ? sellbirdRes.value.json : null;

    context.res = jsonRes(200, {
      success: true,
      message:
        (steyziData && steyziData.message) ||
        (sellbirdData && sellbirdData.message) ||
        "Thank you! Your message has been sent. Our team will get back to you soon.",
      data: steyziData?.data || sellbirdData,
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
