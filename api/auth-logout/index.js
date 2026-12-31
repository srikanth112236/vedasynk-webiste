const { jsonRes } = require("../shared/http");
const {
  readSessionToken,
  deleteSession,
  clearSessionCookie,
} = require("../shared/auth");

module.exports = async function (context, req) {
  try {
    const rawToken = readSessionToken(req);
    if (rawToken) {
      await deleteSession(rawToken).catch(() => {});
    }
    context.res = jsonRes(
      200,
      { success: true },
      { "Set-Cookie": clearSessionCookie(req) },
    );
  } catch (err) {
    context.log.error("[auth/logout]", err);
    context.res = jsonRes(
      200,
      { success: true },
      { "Set-Cookie": clearSessionCookie(req) },
    );
  }
};
