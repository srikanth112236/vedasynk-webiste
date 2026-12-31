const { query, ensureLeadSchema } = require("../shared/db");
const { jsonRes, csvRes, escapeCsvCell } = require("../shared/http");
const { getAuthenticatedAdmin } = require("../shared/auth");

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

    const q = req.query || {};
    const search = String(q.search || "").trim();
    const status = String(q.status || "").trim().toLowerCase();
    const priority = String(q.priority || "").trim().toLowerCase();
    const service = String(q.service || "").trim();
    const sort = String(q.sort || "newest").trim().toLowerCase();
    const format = String(q.format || "").trim().toLowerCase();
    const page = Math.max(1, Number.parseInt(String(q.page || "1"), 10) || 1);
    const limit = Math.min(
      100,
      Math.max(1, Number.parseInt(String(q.limit || "25"), 10) || 25),
    );
    const offset = (page - 1) * limit;

    const where = [];
    const params = [];

    if (search) {
      params.push(`%${search}%`);
      const idx = params.length;
      where.push(
        `(name ILIKE $${idx} OR email ILIKE $${idx} OR company ILIKE $${idx} OR phone ILIKE $${idx} OR message ILIKE $${idx} OR service_interest ILIKE $${idx} OR project_type ILIKE $${idx} OR budget ILIKE $${idx})`,
      );
    }

    if (status && VALID_STATUSES.has(status)) {
      params.push(status);
      where.push(`status = $${params.length}`);
    } else if (status !== "all") {
      // Hide archived leads by default unless explicitly filtered
      where.push(`status <> 'archived'`);
    }

    if (priority && VALID_PRIORITIES.has(priority)) {
      params.push(priority);
      where.push(`priority = $${params.length}`);
    }

    if (service) {
      params.push(service);
      where.push(`service_interest = $${params.length}`);
    }

    const whereSql = where.length > 0 ? `WHERE ${where.join(" AND ")}` : "";
    const orderSql =
      sort === "score"
        ? "ORDER BY lead_score DESC, created_at DESC"
        : "ORDER BY created_at DESC";

    if (format === "csv") {
      const exportRes = await query(
        `SELECT id, name, email, email_type, company, country_code, phone,
                service_interest, project_type, budget, timeline, lead_score,
                heard_from, status, priority, page, source, is_duplicate,
                project_details, attribution, message, notes, created_at, updated_at
         FROM leads
         ${whereSql}
         ${orderSql}
         LIMIT 5000`,
        params,
      );
      const headers = [
        "id",
        "created_at",
        "status",
        "priority",
        "lead_score",
        "name",
        "email",
        "email_type",
        "company",
        "country_code",
        "phone",
        "project_type",
        "service_interest",
        "budget",
        "timeline",
        "heard_from",
        "page",
        "source",
        "is_duplicate",
        "project_details",
        "utm_source",
        "utm_medium",
        "utm_campaign",
        "ai_source",
        "message",
        "notes",
      ];
      const lines = [headers.join(",")];
      for (const row of exportRes.rows) {
        const attr = row.attribution || {};
        lines.push(
          [
            row.id,
            row.created_at ? new Date(row.created_at).toISOString() : "",
            row.status,
            row.priority,
            row.lead_score ?? 0,
            row.name,
            row.email,
            row.email_type || "",
            row.company,
            row.country_code,
            row.phone,
            row.project_type || "",
            row.service_interest,
            row.budget || "",
            row.timeline || "",
            row.heard_from,
            row.page,
            row.source,
            row.is_duplicate ? "true" : "false",
            JSON.stringify(row.project_details || {}),
            attr.utm_source || "",
            attr.utm_medium || "",
            attr.utm_campaign || "",
            attr.ai_source || "",
            row.message,
            row.notes,
          ]
            .map(escapeCsvCell)
            .join(","),
        );
      }
      const dateStr = new Date().toISOString().slice(0, 10);
      context.res = csvRes(`vedasynk-leads-${dateStr}.csv`, lines.join("\n"));
      return;
    }

    const countRes = await query(
      `SELECT COUNT(*)::int AS total FROM leads ${whereSql}`,
      params,
    );
    const total = countRes.rows[0]?.total || 0;

    const listParams = [...params, limit, offset];
    const leadsRes = await query(
      `SELECT id, name, email, email_type, company, country_code, phone,
              service_interest, project_type, budget, timeline, lead_score,
              project_details, heard_from, message, page, source, attribution,
              status, priority, notes, is_duplicate, duplicate_of,
              created_at, updated_at
       FROM leads
       ${whereSql}
       ${orderSql}
       LIMIT $${listParams.length - 1}
       OFFSET $${listParams.length}`,
      listParams,
    );

    const statsRes = await query(
      `SELECT
         COUNT(*)::int AS total,
         COUNT(*) FILTER (WHERE status = 'new')::int AS new_count,
         COUNT(*) FILTER (WHERE status = 'contacted')::int AS contacted_count,
         COUNT(*) FILTER (WHERE status = 'qualified')::int AS qualified_count,
         COUNT(*) FILTER (WHERE status = 'proposal')::int AS proposal_count,
         COUNT(*) FILTER (WHERE status = 'won')::int AS won_count,
         COUNT(*) FILTER (WHERE status = 'lost')::int AS lost_count,
         COUNT(*) FILTER (WHERE status = 'archived')::int AS archived_count,
         COUNT(*) FILTER (WHERE priority = 'high' AND status <> 'archived')::int AS high_priority_count,
         COUNT(*) FILTER (WHERE created_at >= NOW() - INTERVAL '7 days')::int AS last_7d
       FROM leads`,
    );

    const servicesRes = await query(
      `SELECT DISTINCT service_interest
       FROM leads
       WHERE service_interest <> ''
       ORDER BY service_interest ASC`,
    );

    context.res = jsonRes(200, {
      success: true,
      leads: leadsRes.rows,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
      stats: statsRes.rows[0],
      services: servicesRes.rows.map((r) => r.service_interest),
    });
  } catch (err) {
    context.log.error("[crm/leads]", err);
    context.res = jsonRes(500, {
      success: false,
      error: "Unable to load leads.",
    });
  }
};
