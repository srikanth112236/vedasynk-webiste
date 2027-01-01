"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Download,
  Eye,
  EyeOff,
  Loader2,
  LogOut,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/form-fields";

type AdminUser = {
  id: string;
  email: string;
  name: string;
  role: string;
  lastLoginAt?: string | null;
};

type LeadStatus =
  | "new"
  | "contacted"
  | "qualified"
  | "proposal"
  | "won"
  | "lost"
  | "archived";

type LeadPriority = "low" | "medium" | "high";

type Lead = {
  id: string;
  name: string;
  email: string;
  email_type?: string;
  company: string;
  country_code: string;
  phone: string;
  service_interest: string;
  project_type?: string;
  budget?: string;
  timeline?: string;
  lead_score?: number;
  project_details?: Record<string, string | string[]> | null;
  heard_from: string;
  message: string;
  page: string;
  source: string;
  attribution: Record<string, string> | null;
  status: LeadStatus;
  priority: LeadPriority;
  notes: string;
  is_duplicate: boolean;
  duplicate_of: string | null;
  created_at: string;
  updated_at: string;
};

type LeadActivity = {
  id: string;
  actor_email: string;
  action: string;
  detail: string;
  created_at: string;
};

type Stats = {
  total: number;
  new_count: number;
  contacted_count: number;
  qualified_count: number;
  proposal_count: number;
  won_count: number;
  lost_count: number;
  archived_count: number;
  high_priority_count?: number;
  last_7d: number;
};

function scoreBadgeClass(score: number) {
  if (score >= 70) return "border-emerald-200 bg-emerald-50 text-emerald-800";
  if (score >= 45) return "border-amber-200 bg-amber-50 text-amber-800";
  return "border-border bg-bg-soft text-ink-muted";
}

function formatDetailKey(key: string) {
  return key.replace(/[_-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

const STATUS_OPTIONS: { value: LeadStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "qualified", label: "Qualified" },
  { value: "proposal", label: "Proposal" },
  { value: "won", label: "Won" },
  { value: "lost", label: "Lost" },
  { value: "archived", label: "Archived" },
];

const PRIORITY_OPTIONS: { value: LeadPriority; label: string }[] = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

const STATUS_BADGE: Record<LeadStatus, string> = {
  new: "bg-accent-soft text-accent border-accent/20",
  contacted: "bg-bg-muted text-ink-secondary border-border",
  qualified: "bg-amber-50 text-amber-800 border-amber-200",
  proposal: "bg-indigo-50 text-indigo-800 border-indigo-200",
  won: "bg-emerald-50 text-emerald-800 border-emerald-200",
  lost: "bg-rose-50 text-rose-700 border-rose-200",
  archived: "bg-bg-soft text-ink-muted border-border",
};

const PRIORITY_DOT: Record<LeadPriority, string> = {
  high: "bg-rose-600",
  medium: "bg-amber-500",
  low: "bg-ink-muted/50",
};

function formatDate(iso: string | undefined | null) {
  if (!iso) return "—";
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function fullPhone(lead: Pick<Lead, "country_code" | "phone">) {
  const code = (lead.country_code || "").trim();
  const digits = (lead.phone || "").replace(/\D/g, "");
  return `${code} ${digits}`.trim();
}

function waDigits(lead: Pick<Lead, "country_code" | "phone">) {
  return `${lead.country_code || ""}${lead.phone || ""}`.replace(/\D/g, "");
}

export function AdminCrm() {
  const [authLoading, setAuthLoading] = useState(true);
  const [user, setUser] = useState<AdminUser | null>(null);

  // Login form state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginBusy, setLoginBusy] = useState(false);

  // CRM state
  const [leads, setLeads] = useState<Lead[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [services, setServices] = useState<string[]>([]);
  const [loadingLeads, setLoadingLeads] = useState(false);
  const [crmError, setCrmError] = useState<string | null>(null);

  // Filters
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("active");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [serviceFilter, setServiceFilter] = useState("");
  const [sortBy, setSortBy] = useState<"newest" | "score">("newest");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalLeads, setTotalLeads] = useState(0);

  // Detail drawer state
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [activities, setActivities] = useState<LeadActivity[]>([]);
  const [drawerLoading, setDrawerLoading] = useState(false);
  const [draftStatus, setDraftStatus] = useState<LeadStatus>("new");
  const [draftPriority, setDraftPriority] = useState<LeadPriority>("medium");
  const [draftNotes, setDraftNotes] = useState("");
  const [savingDraft, setSavingDraft] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Debounce search input
  useEffect(() => {
    const t = setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 280);
    return () => clearTimeout(t);
  }, [searchInput]);

  // Check current session on mount
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/auth/me", { credentials: "include" });
        if (!res.ok) {
          if (active) setUser(null);
          return;
        }
        const data = (await res.json()) as { success?: boolean; user?: AdminUser };
        if (active && data.success && data.user) {
          setUser(data.user);
        }
      } catch {
        if (active) setUser(null);
      } finally {
        if (active) setAuthLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const buildFilterQuery = useCallback(() => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (statusFilter === "all") params.set("status", "all");
    else if (statusFilter !== "active") params.set("status", statusFilter);
    if (priorityFilter) params.set("priority", priorityFilter);
    if (serviceFilter) params.set("service", serviceFilter);
    if (sortBy === "score") params.set("sort", "score");
    return params;
  }, [search, statusFilter, priorityFilter, serviceFilter, sortBy]);

  const fetchLeads = useCallback(async () => {
    if (!user) return;
    setLoadingLeads(true);
    setCrmError(null);
    try {
      const params = buildFilterQuery();
      params.set("page", String(page));
      params.set("limit", "25");
      const res = await fetch(`/api/crm/leads?${params.toString()}`, {
        credentials: "include",
      });
      if (res.status === 401) {
        setUser(null);
        return;
      }
      const data = (await res.json().catch(() => null)) as {
        success?: boolean;
        error?: string;
        leads?: Lead[];
        stats?: Stats;
        services?: string[];
        pagination?: { total: number; totalPages: number };
      } | null;
      if (!res.ok || !data?.success) {
        throw new Error(data?.error || `Failed to load leads (HTTP ${res.status}).`);
      }
      setLeads(data.leads || []);
      setStats(data.stats || null);
      setServices(data.services || []);
      setTotalLeads(data.pagination?.total ?? 0);
      setTotalPages(data.pagination?.totalPages ?? 1);
    } catch (err) {
      setCrmError(err instanceof Error ? err.message : "Unable to load leads.");
    } finally {
      setLoadingLeads(false);
    }
  }, [user, buildFilterQuery, page]);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    queueMicrotask(() => {
      if (!cancelled) void fetchLeads();
    });
    return () => {
      cancelled = true;
    };
  }, [user, fetchLeads]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError(null);
    setLoginBusy(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          email: loginEmail.trim(),
          password: loginPassword,
        }),
      });
      const data = (await res.json().catch(() => null)) as {
        success?: boolean;
        error?: string;
        user?: AdminUser;
      } | null;
      if (!res.ok || !data?.success || !data.user) {
        throw new Error(data?.error || "Invalid email or password.");
      }
      setUser(data.user);
      setLoginPassword("");
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : "Sign-in failed.");
    } finally {
      setLoginBusy(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include",
    }).catch(() => {});
    setUser(null);
    setSelectedLead(null);
    setLeads([]);
    setStats(null);
  }

  async function openLead(lead: Lead) {
    setSelectedLead(lead);
    setDraftStatus(lead.status);
    setDraftPriority(lead.priority);
    setDraftNotes(lead.notes || "");
    setSaveMessage(null);
    setConfirmDelete(false);
    setDrawerLoading(true);
    try {
      const res = await fetch(`/api/crm/leads/${lead.id}`, {
        credentials: "include",
      });
      if (res.status === 401) {
        setUser(null);
        return;
      }
      const data = (await res.json()) as {
        success?: boolean;
        lead?: Lead;
        activities?: LeadActivity[];
      };
      if (data.success && data.lead) {
        setSelectedLead(data.lead);
        setDraftStatus(data.lead.status);
        setDraftPriority(data.lead.priority);
        setDraftNotes(data.lead.notes || "");
        setActivities(data.activities || []);
      }
    } catch {
      // Keep optimistic list data in drawer
    } finally {
      setDrawerLoading(false);
    }
  }

  async function handleSaveLead() {
    if (!selectedLead) return;
    setSavingDraft(true);
    setSaveMessage(null);
    try {
      const res = await fetch(`/api/crm/leads/${selectedLead.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          status: draftStatus,
          priority: draftPriority,
          notes: draftNotes,
        }),
      });
      const data = (await res.json()) as {
        success?: boolean;
        error?: string;
        lead?: Lead;
        activities?: LeadActivity[];
      };
      if (!res.ok || !data.success || !data.lead) {
        throw new Error(data.error || "Unable to save changes.");
      }
      setSelectedLead(data.lead);
      setActivities(data.activities || []);
      setSaveMessage("Saved");
      void fetchLeads();
    } catch (err) {
      setSaveMessage(
        err instanceof Error ? err.message : "Failed to save changes.",
      );
    } finally {
      setSavingDraft(false);
    }
  }

  async function handleDeleteLead() {
    if (!selectedLead) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/crm/leads/${selectedLead.id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!res.ok) throw new Error("Delete failed");
      setSelectedLead(null);
      setConfirmDelete(false);
      void fetchLeads();
    } catch (err) {
      setSaveMessage(
        err instanceof Error ? err.message : "Unable to delete lead.",
      );
    } finally {
      setDeleting(false);
    }
  }

  function handleExportCsv() {
    const params = buildFilterQuery();
    params.set("format", "csv");
    window.location.href = `/api/crm/leads?${params.toString()}`;
  }

  const attributionEntries = useMemo(() => {
    const attr = selectedLead?.attribution;
    if (!attr || typeof attr !== "object") return [];
    return Object.entries(attr).filter(([, v]) => Boolean(v));
  }, [selectedLead]);

  const projectDetailEntries = useMemo(() => {
    const details = selectedLead?.project_details;
    if (!details || typeof details !== "object") return [];
    return Object.entries(details).filter(([, v]) =>
      Array.isArray(v) ? v.length > 0 : Boolean(v),
    );
  }, [selectedLead]);

  if (authLoading) {
    return (
      <section className="container-page flex min-h-[60vh] items-center justify-center py-20">
        <Loader2 className="h-6 w-6 animate-spin text-ink-muted" />
      </section>
    );
  }

  if (!user) {
    return (
      <section className="container-page flex min-h-[70vh] items-center justify-center py-16">
        <div className="w-full max-w-md rounded-2xl border border-border bg-bg p-6 shadow-sm sm:p-8">
          <div className="mb-6">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Vedasynk CRM
            </p>
            <h1 className="mt-1 font-display text-2xl font-semibold text-ink">
              Admin sign in
            </h1>
            <p className="mt-1.5 text-sm text-ink-secondary">
              Sign in with the seeded administrator account to view and manage
              website leads.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="admin-email">Email</Label>
              <Input
                id="admin-email"
                type="email"
                autoComplete="username"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@vedasynk.com"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="admin-password">Password</Label>
              <div className="relative">
                <Input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {loginError ? (
              <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700" role="alert">
                {loginError}
              </p>
            ) : null}

            <Button type="submit" size="lg" className="w-full" disabled={loginBusy}>
              {loginBusy ? "Signing in…" : "Sign in"}
            </Button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="container-page py-8 md:py-12">
      {/* Header bar */}
      <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
            Vedasynk CRM · Signed in as {user.email}
          </p>
          <h1 className="mt-1 font-display text-2xl font-semibold text-ink sm:text-3xl">
            Website Leads
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => void fetchLeads()}
            disabled={loadingLeads}
          >
            <RefreshCw className={`h-4 w-4 ${loadingLeads ? "animate-spin" : ""}`} />
            Refresh
          </Button>
          <Button variant="outline" size="sm" onClick={handleExportCsv}>
            <Download className="h-4 w-4" />
            Export CSV
          </Button>
          <Button variant="outline" size="sm" onClick={handleLogout}>
            <LogOut className="h-4 w-4" />
            Sign out
          </Button>
        </div>
      </div>

      {/* KPI Strip */}
      {stats ? (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { label: "Total", value: stats.total, filter: "all" },
            { label: "New", value: stats.new_count, filter: "new" },
            { label: "Contacted", value: stats.contacted_count, filter: "contacted" },
            { label: "Qualified", value: stats.qualified_count, filter: "qualified" },
            { label: "Proposal", value: stats.proposal_count, filter: "proposal" },
            { label: "Won", value: stats.won_count, filter: "won" },
          ].map((item) => {
            const active = statusFilter === item.filter;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  setStatusFilter(item.filter);
                  setPage(1);
                }}
                className={`rounded-xl border px-4 py-3 text-left transition-colors ${
                  active
                    ? "border-accent bg-accent-soft/60"
                    : "border-border bg-bg-soft hover:border-ink/25"
                }`}
              >
                <p className="text-xs font-medium text-ink-muted">{item.label}</p>
                <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-ink">
                  {item.value}
                </p>
              </button>
            );
          })}
        </div>
      ) : null}

      {/* Filter bar */}
      <div className="mt-6 flex flex-col gap-3 rounded-xl border border-border bg-bg-soft p-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <Input
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search name, email, company, phone, or message…"
            className="bg-bg pl-9"
          />
        </div>
        <select
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="h-10 rounded-lg border border-border bg-bg px-3 text-sm text-ink"
        >
          <option value="active">Active (hide archived)</option>
          <option value="all">All statuses</option>
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <select
          aria-label="Filter by priority"
          value={priorityFilter}
          onChange={(e) => {
            setPriorityFilter(e.target.value);
            setPage(1);
          }}
          className="h-10 rounded-lg border border-border bg-bg px-3 text-sm text-ink"
        >
          <option value="">All priorities</option>
          {PRIORITY_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <select
          aria-label="Filter by service"
          value={serviceFilter}
          onChange={(e) => {
            setServiceFilter(e.target.value);
            setPage(1);
          }}
          className="h-10 rounded-lg border border-border bg-bg px-3 text-sm text-ink"
        >
          <option value="">All services</option>
          {services.map((svc) => (
            <option key={svc} value={svc}>
              {svc}
            </option>
          ))}
        </select>
        <select
          aria-label="Sort leads"
          value={sortBy}
          onChange={(e) => {
            setSortBy(e.target.value as "newest" | "score");
            setPage(1);
          }}
          className="h-10 rounded-lg border border-border bg-bg px-3 text-sm text-ink"
        >
          <option value="newest">Sort: Newest</option>
          <option value="score">Sort: Highest score</option>
        </select>
      </div>

      {crmError ? (
        <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700" role="alert">
          {crmError}
        </p>
      ) : null}

      {/* Leads table */}
      <div className="mt-5 overflow-hidden rounded-xl border border-border bg-bg">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="border-b border-border bg-bg-soft text-xs uppercase tracking-wider text-ink-muted">
              <tr>
                <th className="px-4 py-3 font-medium">Lead</th>
                <th className="px-4 py-3 font-medium">Contact</th>
                <th className="px-4 py-3 font-medium">Scope &amp; Budget</th>
                <th className="px-4 py-3 font-medium">Score</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Received</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loadingLeads && leads.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-ink-muted">
                    <Loader2 className="mx-auto h-5 w-5 animate-spin" />
                  </td>
                </tr>
              ) : leads.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-ink-muted">
                    No leads match your current filters.
                  </td>
                </tr>
              ) : (
                leads.map((lead) => (
                  <tr
                    key={lead.id}
                    onClick={() => void openLead(lead)}
                    className="cursor-pointer transition-colors hover:bg-bg-soft/80"
                  >
                    <td className="px-4 py-3.5 align-top">
                      <div className="flex items-center gap-2">
                        <span
                          className={`h-2 w-2 shrink-0 rounded-full ${PRIORITY_DOT[lead.priority]}`}
                          title={`Priority: ${lead.priority}`}
                        />
                        <span className="font-medium text-ink">{lead.name}</span>
                        {lead.is_duplicate ? (
                          <span className="rounded border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[10px] font-medium uppercase text-amber-800">
                            Dup
                          </span>
                        ) : null}
                      </div>
                      {lead.company ? (
                        <p className="mt-0.5 pl-4 text-xs text-ink-muted">
                          {lead.company}
                        </p>
                      ) : null}
                    </td>
                    <td className="px-4 py-3.5 align-top text-xs text-ink-secondary">
                      <p className="flex items-center gap-1.5">
                        <span>{lead.email}</span>
                        {lead.email_type === "work" ? (
                          <span className="rounded border border-emerald-200 bg-emerald-50 px-1 py-0 text-[9px] font-medium uppercase text-emerald-700">
                            Work
                          </span>
                        ) : null}
                      </p>
                      <p className="mt-0.5 font-mono tabular-nums text-ink-muted">
                        {fullPhone(lead)}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 align-top text-xs text-ink-secondary">
                      <p className="font-medium text-ink">
                        {lead.project_type || lead.service_interest}
                      </p>
                      {lead.budget || lead.timeline ? (
                        <p className="mt-0.5 text-ink-muted">
                          {[lead.budget, lead.timeline].filter(Boolean).join(" · ")}
                        </p>
                      ) : (
                        <p className="mt-0.5 font-mono text-ink-muted">
                          {lead.page || "/contact"}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      <span
                        className={`inline-flex rounded-md border px-2 py-0.5 font-mono text-xs font-semibold tabular-nums ${scoreBadgeClass(lead.lead_score ?? 0)}`}
                      >
                        {lead.lead_score ?? 0}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${STATUS_BADGE[lead.status]}`}
                      >
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 align-top font-mono text-xs tabular-nums text-ink-muted">
                      {formatDate(lead.created_at)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination footer */}
        <div className="flex items-center justify-between border-t border-border bg-bg-soft px-4 py-3 text-xs text-ink-muted">
          <span className="font-mono tabular-nums">
            {totalLeads} lead{totalLeads === 1 ? "" : "s"} · Page {page} of{" "}
            {totalPages}
          </span>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              Next
            </Button>
          </div>
        </div>
      </div>

      {/* Slide-over detail drawer */}
      {selectedLead ? (
        <div className="fixed inset-0 z-50 flex justify-end bg-ink/40 backdrop-blur-[1px]">
          <div
            className="flex h-full w-full max-w-xl flex-col border-l border-border bg-bg shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Lead details"
          >
            <div className="flex items-start justify-between border-b border-border px-5 py-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-xl font-semibold text-ink">
                    {selectedLead.name}
                  </h2>
                  <span
                    className={`rounded-md border px-2 py-0.5 font-mono text-xs font-semibold tabular-nums ${scoreBadgeClass(selectedLead.lead_score ?? 0)}`}
                  >
                    Score {selectedLead.lead_score ?? 0}/100
                  </span>
                  {selectedLead.is_duplicate ? (
                    <span className="rounded border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[10px] font-medium uppercase text-amber-800">
                      Duplicate
                    </span>
                  ) : null}
                </div>
                <p className="mt-0.5 text-sm text-ink-muted">
                  {selectedLead.company || "No company provided"} ·{" "}
                  {selectedLead.service_interest}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLead(null)}
                className="rounded-lg p-1.5 text-ink-muted hover:bg-bg-muted hover:text-ink"
                aria-label="Close drawer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
              {/* Quick actions */}
              <div className="flex flex-wrap gap-2">
                <a
                  href={`mailto:${selectedLead.email}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-bg-soft px-3 py-1.5 text-xs font-medium text-ink hover:border-ink/30"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Email
                </a>
                <a
                  href={`tel:${waDigits(selectedLead)}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-bg-soft px-3 py-1.5 text-xs font-medium text-ink hover:border-ink/30"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call
                </a>
                <a
                  href={`https://wa.me/${waDigits(selectedLead)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-bg-soft px-3 py-1.5 text-xs font-medium text-ink hover:border-ink/30"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </div>

              {/* Fields grid */}
              <dl className="grid grid-cols-1 gap-3 rounded-xl border border-border bg-bg-soft p-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-ink-muted">Email</dt>
                  <dd className="mt-0.5 flex flex-wrap items-center gap-1.5 break-all font-medium text-ink">
                    <span>{selectedLead.email}</span>
                    {selectedLead.email_type ? (
                      <span className="rounded border border-border bg-bg px-1.5 py-0 text-[10px] font-medium uppercase text-ink-muted">
                        {selectedLead.email_type}
                      </span>
                    ) : null}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-muted">Phone</dt>
                  <dd className="mt-0.5 font-mono tabular-nums text-ink">
                    {fullPhone(selectedLead)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-muted">Project type</dt>
                  <dd className="mt-0.5 font-medium text-ink">
                    {selectedLead.project_type || selectedLead.service_interest}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-muted">Budget &amp; timeline</dt>
                  <dd className="mt-0.5 text-ink">
                    {[selectedLead.budget, selectedLead.timeline]
                      .filter(Boolean)
                      .join(" · ") || "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-muted">Page</dt>
                  <dd className="mt-0.5 font-mono text-xs text-ink">
                    {selectedLead.page || "/contact"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-muted">Heard from</dt>
                  <dd className="mt-0.5 text-ink">
                    {selectedLead.heard_from || "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-muted">Source</dt>
                  <dd className="mt-0.5 font-mono text-xs text-ink">
                    {selectedLead.source}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-muted">Received</dt>
                  <dd className="mt-0.5 font-mono text-xs tabular-nums text-ink">
                    {formatDate(selectedLead.created_at)}
                  </dd>
                </div>
              </dl>

              {/* Branching project scope answers */}
              {projectDetailEntries.length > 0 ? (
                <div>
                  <h3 className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                    Project Scope Answers
                  </h3>
                  <dl className="mt-2 grid grid-cols-1 gap-2.5 rounded-xl border border-border bg-bg p-4 text-sm sm:grid-cols-2">
                    {projectDetailEntries.map(([key, value]) => (
                      <div key={key}>
                        <dt className="text-xs text-ink-muted">
                          {formatDetailKey(key)}
                        </dt>
                        <dd className="mt-1 flex flex-wrap gap-1">
                          {Array.isArray(value) ? (
                            value.map((item) => (
                              <span
                                key={item}
                                className="rounded-md border border-border bg-bg-soft px-2 py-0.5 text-xs text-ink"
                              >
                                {item}
                              </span>
                            ))
                          ) : (
                            <span className="break-all text-xs font-medium text-ink">
                              {value}
                            </span>
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : null}

              {/* Message */}
              <div>
                <h3 className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                  Message
                </h3>
                <p className="mt-2 whitespace-pre-wrap rounded-xl border border-border bg-bg p-4 text-sm leading-relaxed text-ink">
                  {selectedLead.message}
                </p>
              </div>

              {/* Attribution */}
              {attributionEntries.length > 0 ? (
                <div>
                  <h3 className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                    Attribution
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {attributionEntries.map(([key, value]) => (
                      <span
                        key={key}
                        className="rounded-md border border-border bg-bg-soft px-2 py-1 font-mono text-xs text-ink-secondary"
                      >
                        {key}={value}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}

              {/* CRM controls */}
              <div className="space-y-4 rounded-xl border border-border bg-bg-soft p-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="crm-status">Status</Label>
                    <select
                      id="crm-status"
                      value={draftStatus}
                      onChange={(e) =>
                        setDraftStatus(e.target.value as LeadStatus)
                      }
                      className="h-10 w-full rounded-lg border border-border bg-bg px-3 text-sm text-ink"
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="crm-priority">Priority</Label>
                    <select
                      id="crm-priority"
                      value={draftPriority}
                      onChange={(e) =>
                        setDraftPriority(e.target.value as LeadPriority)
                      }
                      className="h-10 w-full rounded-lg border border-border bg-bg px-3 text-sm text-ink"
                    >
                      {PRIORITY_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="crm-notes">Internal notes</Label>
                  <Textarea
                    id="crm-notes"
                    rows={4}
                    value={draftNotes}
                    onChange={(e) => setDraftNotes(e.target.value)}
                    placeholder="Call summary, budget, next follow-up date…"
                    className="bg-bg"
                  />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-ink-muted">
                    {saveMessage || ""}
                  </span>
                  <Button
                    size="sm"
                    onClick={() => void handleSaveLead()}
                    disabled={savingDraft}
                  >
                    {savingDraft ? "Saving…" : "Save changes"}
                  </Button>
                </div>
              </div>

              {/* Activity timeline */}
              <div>
                <h3 className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                  Activity
                </h3>
                {drawerLoading ? (
                  <p className="mt-2 text-xs text-ink-muted">Loading…</p>
                ) : activities.length === 0 ? (
                  <p className="mt-2 text-xs text-ink-muted">No activity yet.</p>
                ) : (
                  <ul className="mt-2 space-y-2 border-l border-border pl-4">
                    {activities.map((act) => (
                      <li key={act.id} className="text-xs">
                        <p className="font-medium text-ink">{act.detail}</p>
                        <p className="text-ink-muted">
                          {act.actor_email} · {formatDate(act.created_at)}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Danger footer */}
            <div className="flex items-center justify-between border-t border-border bg-bg-soft px-5 py-3">
              {confirmDelete ? (
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="text-xs font-medium text-rose-700">
                    Permanently delete this lead?
                  </span>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setConfirmDelete(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => void handleDeleteLead()}
                      disabled={deleting}
                      className="bg-rose-600 text-white hover:bg-rose-700"
                    >
                      {deleting ? "Deleting…" : "Confirm delete"}
                    </Button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-700 hover:underline"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete lead
                </button>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
