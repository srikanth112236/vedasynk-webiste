const { Pool } = require("pg");

let pool = null;

function getSslConfig(connectionString) {
  const mode = (process.env.DATABASE_SSL || "").trim().toLowerCase();
  if (mode === "false" || mode === "disable") return false;
  if (/localhost|127\.0\.0\.1/i.test(connectionString) && mode !== "require") {
    return false;
  }
  return { rejectUnauthorized: false };
}

function getPool() {
  if (pool) return pool;
  const connectionString = (process.env.DATABASE_URL || "").trim();
  if (!connectionString) {
    throw new Error("DATABASE_URL is not configured.");
  }
  pool = new Pool({
    connectionString,
    ssl: getSslConfig(connectionString),
    max: 5,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000,
  });
  return pool;
}

async function query(text, params = []) {
  return getPool().query(text, params);
}

module.exports = {
  getPool,
  query,
};
