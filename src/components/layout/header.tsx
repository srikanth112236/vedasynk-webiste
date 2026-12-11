"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { Button } from "@/components/ui/button";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    // Pause Lenis while the mobile drawer is open so scroll never “sticks”
    void import("@/components/motion/lenis-provider").then(({ getLenis }) => {
      const lenis = getLenis();
      if (!lenis) return;
      if (open) lenis.stop();
      else lenis.start();
    });
    return () => {
      document.body.style.overflow = "";
      void import("@/components/motion/lenis-provider").then(({ getLenis }) => {
        getLenis()?.start();
      });
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled || open
            ? "border-b border-border bg-bg/95 backdrop-blur-md"
            : "border-b border-transparent bg-bg/80 backdrop-blur-sm",
        )}
      >
        <div className="container-page flex h-16 items-center justify-between md:h-[4.25rem]">
          <Logo priority height={104} />

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink-secondary transition-all hover:text-ink hover:underline hover:underline-offset-4"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Button asChild variant="ghost" size="sm">
              <Link href="/contact">Contact</Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/contact#book">Book discovery call</Link>
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-16 z-[45] flex flex-col overflow-y-auto bg-bg md:top-[4.25rem] lg:hidden"
        >
          <nav
            className="container-page flex min-h-full flex-col py-4"
            aria-label="Mobile"
          >
            <div className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex min-h-[52px] items-center border-b border-border/70 text-lg font-medium text-ink transition-colors hover:text-accent"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-2">
              <Button asChild size="lg" className="w-full">
                <Link href="/contact#book" onClick={() => setOpen(false)}>
                  Book discovery call
                </Link>
              </Button>
              <a
                href={`https://wa.me/${SITE.whatsapp}`}
                className="flex min-h-12 items-center justify-center gap-2 rounded-lg border border-border text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp {SITE.whatsappDisplay}
              </a>
            </div>

            <div className="mt-auto space-y-1 pb-6 pt-8 text-sm text-ink-secondary">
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
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
