/* eslint-disable no-console */
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const { getPool, query } = require("../shared/db");
const { hashPassword } = require("../shared/auth");

async function main() {
  const email = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "";
  const name = (process.env.ADMIN_NAME || "Vedasynk Admin").trim();
  const allowReset = process.argv.includes("--reset");

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Set a valid ADMIN_EMAIL env var before running seed.");
  }
  if (password.length < 10) {
    throw new Error("Set ADMIN_PASSWORD env var (at least 10 characters).");
  }

  const schemaSql = fs.readFileSync(
    path.join(__dirname, "..", "db", "schema.sql"),
    "utf8",
  );
  await query(schemaSql);

  const existingCountRes = await query("SELECT COUNT(*)::int AS count FROM admin_users");
  const existingCount = existingCountRes.rows[0].count;
  const existingByEmail = await query(
    "SELECT id, email FROM admin_users WHERE email = $1 LIMIT 1",
    [email],
  );

  if (existingCount > 0 && existingByEmail.rows.length === 0 && !allowReset) {
    throw new Error(
      "An admin user already exists. Only one seeded admin account is allowed. Use --reset to replace its password/email explicitly.",
    );
  }

  const passwordHash = hashPassword(password);

  if (existingByEmail.rows.length > 0) {
    if (!allowReset) {
      console.log(`Admin user ${email} already exists. Pass --reset to rotate password.`);
      return;
    }
    await query(
      `UPDATE admin_users
       SET name = $1, password_hash = $2
       WHERE email = $3`,
      [name, passwordHash, email],
    );
    await query("DELETE FROM admin_sessions WHERE user_id = $1", [
      existingByEmail.rows[0].id,
    ]);
    console.log(`Updated password for seeded admin: ${email}`);
    return;
  }

  if (allowReset && existingCount > 0) {
    await query("DELETE FROM admin_users");
  }

  await query(
    `INSERT INTO admin_users (id, email, name, password_hash, role)
     VALUES ($1, $2, $3, $4, 'admin')`,
    [crypto.randomUUID(), email, name, passwordHash],
  );
  console.log(`Seeded single admin account: ${email}`);
}

main()
  .catch((err) => {
    console.error("[seed-admin]", err.message || err);
    process.exitCode = 1;
  })
  .finally(async () => {
    try {
      await getPool().end();
    } catch {
      // Ignore pool teardown error if DATABASE_URL was missing
    }
  });
