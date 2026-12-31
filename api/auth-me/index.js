const { jsonRes } = require("../shared/http");
const { getAuthenticatedAdmin } = require("../shared/auth");

module.exports = async function (context, req) {
  try {
    const admin = await getAuthenticatedAdmin(req);
    if (!admin) {
      context.res = jsonRes(401, {
        success: false,
        error: "Not authenticated.",
      });
      return;
    }
    context.res = jsonRes(200, {
      success: true,
      user: {
        id: admin.id,
        email: admin.email,
        name: admin.name,
        role: admin.role,
        lastLoginAt: admin.last_login_at,
      },
    });
  } catch (err) {
    context.log.error("[auth/me]", err);
    context.res = jsonRes(500, {
      success: false,
      error: "Unable to verify session.",
    });
  }
};
