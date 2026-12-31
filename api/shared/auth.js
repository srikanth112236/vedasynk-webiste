const crypto = require("crypto");
const { query } = require("./db");
const { parseCookies, getClientIp, getUserAgent, isHttpsRequest } = require("./http");

const SESSION_COOKIE = "vs_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days
const SCRYPT_KEYLEN = 64;

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, SCRYPT_KEYLEN).toString("hex");
  return `scrypt$${salt}$${derived}`;
}

function verifyPassword(password, storedHash) {
  if (typeof password !== "string" || typeof storedHash !== "string") {
    return false;
  }
  const parts = storedHash.split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  const [, salt, hashHex] = parts;
  if (!salt || !hashHex) return false;
  const derived = crypto.scryptSync(password, salt, SCRYPT_KEYLEN);
  const expected = Buffer.from(hashHex, "hex");
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function hashToken(rawToken) {
  return crypto.createHash("sha256").update(rawToken).digest("hex");
}

function buildSessionCookie(rawToken, req) {
  const parts = [
    `${SESSION_COOKIE}=${encodeURIComponent(rawToken)}`,
    "HttpOnly",
    "Path=/",
    "SameSite=Lax",
    `Max-Age=${SESSION_TTL_SECONDS}`,
  ];
  if (isHttpsRequest(req)) parts.push("Secure");
  return parts.join("; ");
}

function clearSessionCookie(req) {
  const parts = [
    `${SESSION_COOKIE}=`,
    "HttpOnly",
    "Path=/",
    "SameSite=Lax",
    "Max-Age=0",
  ];
  if (isHttpsRequest(req)) parts.push("Secure");
  return parts.join("; ");
}

function readSessionToken(req) {
  const headers = (req && req.headers) || {};
  const cookieHeader = headers.cookie || headers.Cookie || "";
  const cookies = parseCookies(cookieHeader);
  return cookies[SESSION_COOKIE] || null;
}

async function createSession(userId, req) {
  const rawToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = hashToken(rawToken);
  const expiresAt = new Date(Date.now() + SESSION_TTL_SECONDS * 1000);
  await query(
    `INSERT INTO admin_sessions (id, user_id, token_hash, expires_at, ip_address, user_agent)
     VALUES ($1, $2, $3, $4, $5, $6)`,
    [crypto.randomUUID(), userId, tokenHash, expiresAt, getClientIp(req), getUserAgent(req)],
  );
  return { rawToken, expiresAt };
}

async function deleteSession(rawToken) {
  if (!rawToken) return;
  await query(`DELETE FROM admin_sessions WHERE token_hash = $1`, [hashToken(rawToken)]);
}

async function getAuthenticatedAdmin(req) {
  const rawToken = readSessionToken(req);
  if (!rawToken) return null;
  const tokenHash = hashToken(rawToken);
  const result = await query(
    `SELECT u.id, u.email, u.name, u.role, u.last_login_at, s.id AS session_id, s.expires_at
     FROM admin_sessions s
     INNER JOIN admin_users u ON u.id = s.user_id
     WHERE s.token_hash = $1
       AND s.expires_at > NOW()
     LIMIT 1`,
    [tokenHash],
  );
  return result.rows[0] || null;
}

module.exports = {
  SESSION_COOKIE,
  SESSION_TTL_SECONDS,
  hashPassword,
  verifyPassword,
  hashToken,
  buildSessionCookie,
  clearSessionCookie,
  readSessionToken,
  createSession,
  deleteSession,
  getAuthenticatedAdmin,
};
