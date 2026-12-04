import {
  BedDouble,
  CheckCircle2,
  PhoneCall,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Terminal,
} from "lucide-react";

export function ProjectPreviewFrame({ slug }: { slug: string }) {
  switch (slug) {
    case "hvac-operations-platform":
      return (
        <div className="flex h-full w-full items-center justify-center bg-[oklch(95.5%_0.01_240)] p-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] md:p-7">
          <div className="w-full rounded-2xl border border-border bg-bg p-4 text-ink shadow-[0_18px_40px_-24px_oklch(20%_0.03_250/0.22)]">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <Terminal className="h-3.5 w-3.5 text-accent" />
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-secondary">
                  Control Room · 1 Login
                </span>
              </div>
              <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-medium text-accent tabular-nums">
                25 screens · 0 sheets
              </span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                { label: "Open Pipeline", val: "$18,050" },
                { label: "Collected", val: "$2,070" },
                { label: "Publish Speed", val: "≤ 10s" },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-border bg-bg-soft p-2.5"
                >
                  <p className="text-[10px] text-ink-muted">{m.label}</p>
                  <p className="mt-1 font-mono text-sm font-semibold text-ink tabular-nums">
                    {m.val}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-3 space-y-1.5 font-mono text-[10px]">
              {[
                { mod: "Content Studio", state: "v4 · Immutable restore" },
                { mod: "Dispatch & Jobs", state: "Lead → Quote → Invoice" },
              ].map((row) => (
                <div
                  key={row.mod}
                  className="flex items-center justify-between rounded-lg border border-border/80 bg-bg-soft px-2.5 py-1.5"
                >
                  <span className="font-medium text-ink">{row.mod}</span>
                  <span className="text-accent">{row.state}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "vedavoice-ai-receptionist":
      return (
        <div className="flex h-full w-full items-center justify-center bg-[oklch(95.5%_0.012_250)] p-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] md:p-7">
          <div className="w-full rounded-2xl border border-border bg-bg p-4 shadow-[0_18px_40px_-24px_oklch(20%_0.03_250/0.25)]">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <PhoneCall className="h-4 w-4 text-success" />
                <span className="text-xs font-semibold text-ink">
                  VedaVoice · 24/7 AI Receptionist
                </span>
              </div>
              <span className="rounded-full bg-success/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-success">
                First-ring active
              </span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                { label: "Call QA", val: "98 / 100" },
                { label: "Languages", val: "EN · ES" },
                { label: "Calendar", val: "Synced" },
              ].map((s) => (
                <div key={s.label} className="rounded-lg bg-bg-soft p-2">
                  <p className="text-[10px] text-ink-muted">{s.label}</p>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-ink tabular-nums">
                    {s.val}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-3 space-y-1.5 text-[11px]">
              <div className="flex items-center justify-between rounded-lg border border-border/80 px-2.5 py-2">
                <span className="font-medium text-ink">
                  Inbound · Dental Consult
                </span>
                <span className="font-mono text-[10px] text-success">
                  Booked 11:30 AM
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-bg-soft px-2.5 py-2">
                <span className="text-ink-secondary">
                  Supervisor whisper &amp; takeover
                </span>
                <span className="font-mono text-[10px] text-accent">Ready</span>
              </div>
            </div>
          </div>
        </div>
      );

    case "steyzi-stay-os":
      return (
        <div className="flex h-full w-full items-center justify-center bg-[oklch(95.5%_0.014_210)] p-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] md:p-7">
          <div className="w-full rounded-2xl border border-border bg-bg p-4 text-ink shadow-[0_18px_40px_-24px_oklch(20%_0.03_250/0.22)]">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <BedDouble className="h-4 w-4 text-accent" />
                <span className="text-xs font-semibold">
                  Steyzi · PG &amp; Hostel OS
                </span>
              </div>
              <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-medium text-accent tabular-nums">
                94% Occupied
              </span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                { label: "Beds", val: "148" },
                { label: "UPI Rent", val: "₹9.4L" },
                { label: "Gate Pass", val: "OTP + KYC" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-border bg-bg-soft p-2"
                >
                  <p className="text-[10px] text-ink-muted">{stat.label}</p>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-ink tabular-nums">
                    {stat.val}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-3 space-y-1.5 text-[11px]">
              <div className="flex items-center justify-between rounded-lg border border-border/80 bg-bg-soft px-2.5 py-1.5">
                <span>Room 204 · Resident KYC</span>
                <span className="font-mono text-[10px] text-success">e-Signed</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-border/80 bg-bg-soft px-2.5 py-1.5">
                <span>Room 309 · QR Rent</span>
                <span className="font-mono text-[10px] text-success">Settled</span>
              </div>
            </div>
          </div>
        </div>
      );

    case "meshvi-b2b-deal-network":
      return (
        <div className="flex h-full w-full items-center justify-center bg-[oklch(95.5%_0.012_250)] p-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] md:p-7">
          <div className="w-full rounded-2xl border border-border bg-bg p-4 shadow-[0_18px_40px_-24px_oklch(20%_0.03_250/0.25)]">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-accent" />
                <span className="text-xs font-semibold text-ink">
                  MESHVI · Verified Deal Room
                </span>
              </div>
              <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-medium text-accent">
                DNS Verified
              </span>
            </div>
            <div className="mt-3 rounded-xl border border-border bg-bg-soft p-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                Intent Match · IN ↔ UK / US
              </p>
              <p className="mt-1 text-xs font-medium text-ink">
                &ldquo;Enterprise logistics SaaS seeking GCC distribution&rdquo;
              </p>
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px]">
              <span className="inline-flex items-center gap-1 text-success">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Double opt-in · Zero cold spam
              </span>
              <span className="rounded-md bg-ink px-2 py-1 font-mono text-[10px] text-white">
                NDA Active
              </span>
            </div>
          </div>
        </div>
      );

    case "custom-ats-ai-recruitment-crm":
      return (
        <div className="flex h-full w-full items-center justify-center bg-[oklch(95.5%_0.012_255)] p-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] md:p-7">
          <div className="w-full rounded-2xl border border-border bg-bg p-4 text-ink shadow-[0_18px_40px_-24px_oklch(20%_0.03_250/0.22)]">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-accent" />
                <span className="text-xs font-semibold">
                  Custom ATS + AI CRM
                </span>
              </div>
              <span className="font-mono text-[10px] font-medium text-accent tabular-nums">
                10-stage pipeline
              </span>
            </div>
            <div className="mt-3 space-y-2 text-[11px]">
              {[
                { stage: "01 · AI JD & Intake", metric: "Auto-scoped" },
                { stage: "02 · Resume Extraction", metric: "94% match score" },
                { stage: "03 · Client Submission", metric: "3 shortlisted" },
              ].map((item) => (
                <div
                  key={item.stage}
                  className="flex items-center justify-between rounded-lg border border-border/80 bg-bg-soft px-3 py-2"
                >
                  <span className="font-mono text-ink">{item.stage}</span>
                  <span className="font-mono text-[10px] font-medium text-accent">
                    {item.metric}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "medstaff-global-portal":
      return (
        <div className="flex h-full w-full items-center justify-center bg-[oklch(95.5%_0.012_230)] p-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] md:p-7">
          <div className="w-full rounded-2xl border border-border bg-bg p-4 shadow-[0_18px_40px_-24px_oklch(20%_0.03_250/0.25)]">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <Stethoscope className="h-4 w-4 text-accent" />
                <span className="text-xs font-semibold text-ink">
                  MedStaff Global · Clinical HR
                </span>
              </div>
              <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] text-accent">
                Credentialed
              </span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
              {[
                "Medical Physics",
                "Biomedical Eng.",
                "Nursing & ICU",
                "Paramedical & QA",
              ].map((dept) => (
                <div
                  key={dept}
                  className="rounded-lg border border-border/80 bg-bg-soft px-2.5 py-2 font-medium text-ink"
                >
                  {dept}
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "mentoos-d2c-apparel":
    default:
      return (
        <div className="flex h-full w-full items-center justify-center bg-[oklch(96%_0.008_90)] p-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] md:p-7">
          <div className="w-full rounded-2xl border border-border bg-bg p-4 shadow-[0_18px_40px_-24px_oklch(20%_0.03_250/0.22)]">
            <div className="flex items-center justify-between rounded-lg bg-ink px-3 py-1.5 text-[10px] font-medium text-white">
              <span>MENTOOS · MEN&apos;S APPAREL</span>
              <span className="font-mono text-[#5eead4]">CODE: BUMPER10</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 text-[11px]">
              {[
                { name: "Chinos", price: "₹1,299" },
                { name: "Nehru Jacket", price: "₹1,899" },
                { name: "Kurta Set", price: "₹1,599" },
              ].map((p) => (
                <div
                  key={p.name}
                  className="rounded-xl border border-border bg-bg-soft p-2.5"
                >
                  <div className="h-10 rounded-md bg-[oklch(90%_0.015_150)]" />
                  <p className="mt-2 font-medium text-ink">{p.name}</p>
                  <p className="font-mono text-[10px] text-ink-muted tabular-nums">
                    {p.price}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] text-ink-secondary">
              <span>Kanpur D2C · Mobile Storefront</span>
              <span className="inline-flex items-center gap-1 font-medium text-ink">
                <ShoppingBag className="h-3.5 w-3.5" />
                Add to Bag
              </span>
            </div>
          </div>
        </div>
      );
  }
}

export function HvacControlRoomFrame() {
  return (
    <div className="rounded-3xl border border-border bg-bg p-5 text-ink shadow-[0_24px_60px_-28px_oklch(16%_0.02_250/0.18)] md:p-6">
      <div className="flex items-center justify-between border-b border-border pb-3.5">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-accent" />
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink">
            Control Room · One Login
          </span>
        </div>
        <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent tabular-nums">
          25 Screens · 5 Workspaces
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { label: "Open Pipeline", val: "$18,050" },
          { label: "Collected", val: "$2,070" },
          { label: "Publish", val: "≤ 10s" },
          { label: "Spreadsheets", val: "0" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-border bg-bg-soft p-2.5"
          >
            <p className="text-[10px] text-ink-muted">{stat.label}</p>
            <p className="mt-1 font-mono text-sm font-semibold text-ink tabular-nums md:text-base">
              {stat.val}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 space-y-2 text-xs">
        {[
          {
            dept: "Website & Content Studio",
            detail: "25 pages · Draft-safe · Immutable v4 restore",
            tag: "CMS",
          },
          {
            dept: "CRM, Sales & Dispatch",
            detail: "Lead → Quote → Job Checklist → Signature",
            tag: "OPS",
          },
          {
            dept: "Invoices, Payroll & Campaigns",
            detail: "Locked ledgers · Commission · Rate-capped sends",
            tag: "FIN",
          },
        ].map((row) => (
          <div
            key={row.dept}
            className="flex items-center justify-between rounded-xl border border-border/80 bg-bg-soft px-3 py-2.5"
          >
            <div>
              <p className="font-medium text-ink">{row.dept}</p>
              <p className="text-[11px] text-ink-secondary">{row.detail}</p>
            </div>
            <span className="rounded-md border border-border bg-bg px-2 py-0.5 font-mono text-[10px] font-medium text-accent">
              {row.tag}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
