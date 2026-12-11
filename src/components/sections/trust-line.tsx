import Link from "next/link";

export function TrustLine({ updated = "December 2026" }: { updated?: string }) {
  return (
    <div className="border-t border-border bg-bg">
      <div className="container-page py-4 text-xs text-ink-muted">
        Reviewed by{" "}
        <Link
          href="/about"
          className="font-medium text-ink-secondary underline decoration-border underline-offset-4 hover:text-accent"
        >
          Srikanth, Founder &amp; CEO
        </Link>{" "}
        · Last updated {updated}
      </div>
    </div>
  );
}
