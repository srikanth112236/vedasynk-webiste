import Link from "next/link";

export function TrustLine({ updated = "December 2026" }: { updated?: string }) {
  return (
    <div className="border-t border-border bg-bg">
      <div className="container-page flex flex-wrap items-center gap-x-2 gap-y-1 py-4 text-xs text-ink-muted">
        <span>Vedasynk Technologies Private Limited · Bangalore · Founded 2025</span>
        <span aria-hidden>·</span>
        <span>
          Reviewed by{" "}
          <Link
            href="/about"
            className="font-medium text-ink-secondary underline decoration-border underline-offset-4 hover:text-accent"
          >
            Srikanth, Founder &amp; CEO
          </Link>
        </span>
        <span aria-hidden>·</span>
        <span>Last updated {updated}</span>
      </div>
    </div>
  );
}
