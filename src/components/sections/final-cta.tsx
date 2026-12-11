"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { SITE } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { MagneticWrapper } from "@/components/motion/magnetic";
import { useLeadModal } from "@/components/forms/lead-modal";
import { Logo } from "@/components/layout/logo";

export function FinalCta({
  title = "Ready to ship software, brand, and growth that convert?",
  description = "Book a discovery call with Vedasynk. We’ll clarify goals, recommend a scoped path for your website, app, or brand, and tell you honestly if we’re the right fit.",
}: {
  title?: string;
  description?: string;
}) {
  const { openLeadModal } = useLeadModal();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [28, 0]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-t border-border bg-bg py-20 md:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(49%_0.19_258/0.06),transparent_60%)]"
      />
      <motion.div
        style={reduce ? undefined : { scale, y }}
        className="container-page relative"
      >
        <div className="mx-auto max-w-2xl text-center">
            <div className="flex justify-center">
              <Logo height={84} className="h-11" />
            </div>
            <h2 className="mt-6 text-balance text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              {title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-secondary md:text-lg">
              {description}
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <MagneticWrapper>
                <Button
                  size="lg"
                  type="button"
                  onClick={() =>
                    openLeadModal({
                      title: "Book a discovery conversation",
                      description:
                        "Tell us your goal and timeline—we’ll follow up with next steps.",
                    })
                  }
                >
                  Submit a project brief
                </Button>
              </MagneticWrapper>
              <MagneticWrapper strength={0.25}>
                <Button asChild variant="outline" size="lg">
                  <Link href="/contact#book">Book a discovery call</Link>
                </Button>
              </MagneticWrapper>
              <MagneticWrapper strength={0.2}>
                <Button asChild variant="ghost" size="lg">
                  <a
                    href={`https://wa.me/${SITE.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp us
                  </a>
                </Button>
              </MagneticWrapper>
            </div>
            <p className="mt-6 text-sm text-ink-muted">
              Or email{" "}
              <a
                href={`mailto:${SITE.emailSales}`}
                className="text-accent transition-colors hover:underline"
              >
                {SITE.emailSales}
              </a>
            </p>
        </div>
      </motion.div>
    </section>
  );
}
