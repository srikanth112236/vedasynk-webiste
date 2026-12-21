import Link from "next/link";
import { SITE, NAV_LINKS } from "@/lib/constants";
import { PRIMARY_SERVICES } from "@/content/services";
import { INDUSTRIES } from "@/content/industries";
import { Logo } from "./logo";

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Steyzi", href: "/steyzi" },
  { label: "Process", href: "/process" },
  { label: "Technology", href: "/technology" },
  { label: "Careers", href: "/careers" },
  { label: "Blog", href: "/blog" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-soft">
      <div className="container-page py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4 lg:col-span-1">
            <Logo height={120}/>
            <p className="max-w-xs text-sm leading-relaxed text-ink-secondary">
              {SITE.tagline} Based in {SITE.city}. Delivered worldwide.
            </p>
            <div className="space-y-0 text-sm text-ink-secondary">
              <a
                href={`mailto:${SITE.emailSales}`}
                className="flex min-h-11 items-center hover:text-accent"
              >
                {SITE.emailSales}
              </a>
              <a
                href={`tel:${SITE.phone}`}
                className="flex min-h-11 items-center hover:text-accent"
              >
                {SITE.phoneDisplay}
              </a>
              <a
                href={`https://wa.me/${SITE.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center hover:text-accent"
              >
                WhatsApp {SITE.whatsappDisplay}
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-ink">Services</h3>
            <ul className="space-y-0">
              {PRIMARY_SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="flex min-h-11 items-center text-sm text-ink-secondary hover:text-accent"
                  >
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
              {[
                { label: "AI Solutions", href: "/services/ai-solutions" },
                {
                  label: "Software Development",
                  href: "/services/software-development",
                },
                { label: "Cloud Solutions", href: "/services/cloud-solutions" },
                {
                  label: "Enterprise Software",
                  href: "/services/enterprise-software",
                },
              ].map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="flex min-h-11 items-center text-sm text-ink-secondary hover:text-accent"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="flex min-h-11 items-center text-sm font-medium text-accent"
                >
                  All services →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-ink">Explore</h3>
            <ul className="space-y-0">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex min-h-11 items-center text-sm text-ink-secondary hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/case-studies"
                  className="inline-flex min-h-11 items-center text-sm text-ink-secondary hover:text-accent"
                >
                  Case studies
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio/vedavoice-ai-receptionist"
                  className="inline-flex min-h-11 items-center text-sm text-ink-secondary hover:text-accent"
                >
                  VedaVoice AI
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-ink">Company</h3>
            <ul className="space-y-0">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex min-h-11 items-center text-sm text-ink-secondary hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Industries
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-secondary">
            {INDUSTRIES.map((industry) => (
              <li key={industry.slug}>
                <Link
                  href={`/industries/${industry.slug}`}
                  className="hover:text-accent"
                >
                  {industry.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pb-16 pt-8 text-sm text-ink-muted md:flex-row md:items-center md:justify-between md:pb-0">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <div className="flex gap-5">
            <Link href="/privacy" className="flex min-h-11 min-w-11 items-center justify-center hover:text-ink">
              Privacy
            </Link>
            <Link href="/terms" className="flex min-h-11 min-w-11 items-center justify-center hover:text-ink">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
