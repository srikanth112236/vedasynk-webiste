function jsonRes(status, body, extraHeaders = {}) {
  return {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
    body,
  };
}

function csvRes(filename, csvContent) {
  return {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
    body: csvContent,
  };
}

function parseCookies(cookieHeader) {
  const out = {};
  if (!cookieHeader || typeof cookieHeader !== "string") return out;
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (!key) continue;
    try {
      out[key] = decodeURIComponent(val);
    } catch {
      out[key] = val;
    }
  }
  return out;
}

function getClientIp(req) {
  const headers = (req && req.headers) || {};
  const forwarded = headers["x-forwarded-for"] || headers["X-Forwarded-For"];
  if (forwarded) {
    return String(forwarded).split(",")[0].trim().slice(0, 64);
  }
  const clientIp = headers["x-client-ip"] || headers["X-Client-Ip"];
  return clientIp ? String(clientIp).trim().slice(0, 64) : null;
}

function getUserAgent(req) {
  const headers = (req && req.headers) || {};
  const ua = headers["user-agent"] || headers["User-Agent"] || "";
  return String(ua).slice(0, 300) || null;
}

function isHttpsRequest(req) {
  const headers = (req && req.headers) || {};
  const proto = String(
    headers["x-forwarded-proto"] || headers["X-Forwarded-Proto"] || "",
  ).toLowerCase();
  if (proto === "https") return true;
  if (proto === "http") return false;
  return process.env.NODE_ENV === "production";
}

function escapeCsvCell(value) {
  const str = String(value ?? "");
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

module.exports = {
  jsonRes,
  csvRes,
  parseCookies,
  getClientIp,
  getUserAgent,
  isHttpsRequest,
  escapeCsvCell,
};
