const { Pool } = require("pg");

let pool = null;
let schemaReadyPromise = null;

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

/**
 * Idempotently add newer CRM columns so live deployments upgrade smoothly
 * without requiring manual SQL migrations.
 */
async function ensureLeadSchema() {
  if (!schemaReadyPromise) {
    schemaReadyPromise = (async () => {
      await query(`
        ALTER TABLE leads
          ADD COLUMN IF NOT EXISTS project_type TEXT NOT NULL DEFAULT '',
          ADD COLUMN IF NOT EXISTS budget TEXT NOT NULL DEFAULT '',
          ADD COLUMN IF NOT EXISTS timeline TEXT NOT NULL DEFAULT '',
          ADD COLUMN IF NOT EXISTS email_type TEXT NOT NULL DEFAULT 'personal',
          ADD COLUMN IF NOT EXISTS lead_score INT NOT NULL DEFAULT 0,
          ADD COLUMN IF NOT EXISTS project_details JSONB NOT NULL DEFAULT '{}'::jsonb;
      `);
      await query(
        `CREATE INDEX IF NOT EXISTS idx_leads_score ON leads (lead_score DESC);`,
      );
      await query(
        `CREATE INDEX IF NOT EXISTS idx_leads_ip_created ON leads (ip_address, created_at DESC);`,
      );
    })().catch((err) => {
      schemaReadyPromise = null;
      throw err;
    });
  }
  return schemaReadyPromise;
}

module.exports = {
  getPool,
  query,
  ensureLeadSchema,
};
