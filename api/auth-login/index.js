const { query } = require("../shared/db");
const { jsonRes } = require("../shared/http");
const {
  verifyPassword,
  createSession,
  buildSessionCookie,
} = require("../shared/auth");

module.exports = async function (context, req) {
  try {
    const body = req.body || {};
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!email || !password) {
      context.res = jsonRes(400, {
        success: false,
        error: "Email and password are required.",
      });
      return;
    }

    const result = await query(
      `SELECT id, email, name, role, password_hash
       FROM admin_users
       WHERE email = $1
       LIMIT 1`,
      [email],
    );
    const user = result.rows[0];

    if (!user || !verifyPassword(password, user.password_hash)) {
      context.res = jsonRes(401, {
        success: false,
        error: "Invalid email or password.",
      });
      return;
    }

    const { rawToken } = await createSession(user.id, req);
    await query(`UPDATE admin_users SET last_login_at = NOW() WHERE id = $1`, [
      user.id,
    ]);
    // Opportunistically clean up expired sessions
    await query(`DELETE FROM admin_sessions WHERE expires_at <= NOW()`).catch(
      () => {},
    );

    context.res = jsonRes(
      200,
      {
        success: true,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        },
      },
      {
        "Set-Cookie": buildSessionCookie(rawToken, req),
      },
    );
  } catch (err) {
    context.log.error("[auth/login]", err);
    context.res = jsonRes(500, {
      success: false,
      error: "Unable to sign in right now.",
    });
  }
};
