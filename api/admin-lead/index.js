const crypto = require("crypto");
const { query, ensureLeadSchema } = require("../shared/db");
const { jsonRes } = require("../shared/http");
const { getAuthenticatedAdmin } = require("../shared/auth");

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const VALID_STATUSES = new Set([
  "new",
  "contacted",
  "qualified",
  "proposal",
  "won",
  "lost",
  "archived",
]);
const VALID_PRIORITIES = new Set(["low", "medium", "high"]);

module.exports = async function (context, req) {
  try {
    const admin = await getAuthenticatedAdmin(req);
    if (!admin) {
      context.res = jsonRes(401, { success: false, error: "Unauthorized." });
      return;
    }

    await ensureLeadSchema();

    const id = String(
      (context.bindingData && context.bindingData.id) || "",
    ).trim();
    if (!UUID_RE.test(id)) {
      context.res = jsonRes(400, { success: false, error: "Invalid lead ID." });
      return;
    }

    const method = String(req.method || "GET").toUpperCase();

    if (method === "GET") {
      const leadRes = await query(`SELECT * FROM leads WHERE id = $1 LIMIT 1`, [
        id,
      ]);
      const lead = leadRes.rows[0];
      if (!lead) {
        context.res = jsonRes(404, { success: false, error: "Lead not found." });
        return;
      }
      const actRes = await query(
        `SELECT id, actor_email, action, detail, created_at
         FROM lead_activities
         WHERE lead_id = $1
         ORDER BY created_at DESC
         LIMIT 50`,
        [id],
      );
      context.res = jsonRes(200, {
        success: true,
        lead,
        activities: actRes.rows,
      });
      return;
    }

    if (method === "PATCH") {
      const existingRes = await query(
        `SELECT id, status, priority, notes FROM leads WHERE id = $1 LIMIT 1`,
        [id],
      );
      const existing = existingRes.rows[0];
      if (!existing) {
        context.res = jsonRes(404, { success: false, error: "Lead not found." });
        return;
      }

      const body = req.body || {};
      const sets = [];
      const params = [];
      const activityLogs = [];

      if (body.status !== undefined) {
        const nextStatus = String(body.status).trim().toLowerCase();
        if (!VALID_STATUSES.has(nextStatus)) {
          context.res = jsonRes(400, {
            success: false,
            error: "Invalid status value.",
          });
          return;
        }
        if (nextStatus !== existing.status) {
          params.push(nextStatus);
          sets.push(`status = $${params.length}`);
          activityLogs.push({
            action: "status_changed",
            detail: `${existing.status} → ${nextStatus}`,
          });
        }
      }

      if (body.priority !== undefined) {
        const nextPriority = String(body.priority).trim().toLowerCase();
        if (!VALID_PRIORITIES.has(nextPriority)) {
          context.res = jsonRes(400, {
            success: false,
            error: "Invalid priority value.",
          });
          return;
        }
        if (nextPriority !== existing.priority) {
          params.push(nextPriority);
          sets.push(`priority = $${params.length}`);
          activityLogs.push({
            action: "priority_changed",
            detail: `${existing.priority} → ${nextPriority}`,
          });
        }
      }

      if (body.notes !== undefined) {
        const nextNotes = String(body.notes).slice(0, 8000);
        if (nextNotes !== existing.notes) {
          params.push(nextNotes);
          sets.push(`notes = $${params.length}`);
          activityLogs.push({
            action: "notes_updated",
            detail: nextNotes.trim() ? "Updated internal notes" : "Cleared notes",
          });
        }
      }

      if (sets.length === 0) {
        const leadRes = await query(`SELECT * FROM leads WHERE id = $1 LIMIT 1`, [
          id,
        ]);
        context.res = jsonRes(200, {
          success: true,
          lead: leadRes.rows[0],
        });
        return;
      }

      params.push(id);
      const updatedRes = await query(
        `UPDATE leads
         SET ${sets.join(", ")}, updated_at = NOW()
         WHERE id = $${params.length}
         RETURNING *`,
        params,
      );

      for (const entry of activityLogs) {
        await query(
          `INSERT INTO lead_activities (id, lead_id, actor_email, action, detail)
           VALUES ($1, $2, $3, $4, $5)`,
          [crypto.randomUUID(), id, admin.email, entry.action, entry.detail],
        );
      }

      const actRes = await query(
        `SELECT id, actor_email, action, detail, created_at
         FROM lead_activities
         WHERE lead_id = $1
         ORDER BY created_at DESC
         LIMIT 50`,
        [id],
      );

      context.res = jsonRes(200, {
        success: true,
        lead: updatedRes.rows[0],
        activities: actRes.rows,
      });
      return;
    }

    if (method === "DELETE") {
      const delRes = await query(
        `DELETE FROM leads WHERE id = $1 RETURNING id`,
        [id],
      );
      if (delRes.rows.length === 0) {
        context.res = jsonRes(404, { success: false, error: "Lead not found." });
        return;
      }
      context.res = jsonRes(200, { success: true, deletedId: id });
      return;
    }

    context.res = jsonRes(405, { success: false, error: "Method not allowed." });
  } catch (err) {
    context.log.error("[admin/leads/{id}]", err);
    context.res = jsonRes(500, {
      success: false,
      error: "Unable to process lead request.",
    });
  }
};
