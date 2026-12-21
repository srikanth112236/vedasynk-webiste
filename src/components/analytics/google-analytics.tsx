"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Script from "next/script";
import { GA_MEASUREMENT_ID, trackEvent } from "@/lib/analytics";

const LINK_EVENT_RULES: Array<{
  match: (href: string) => boolean;
  event: string;
}> = [
  { match: (href) => href.startsWith("tel:"), event: "phone_click" },
  {
    match: (href) =>
      href.includes("wa.me/") || href.includes("whatsapp.com/"),
    event: "whatsapp_click",
  },
  { match: (href) => href.includes("calendly.com/"), event: "book_call_click" },
  { match: (href) => href.includes("/contact#book"), event: "book_call_cta_click" },
  { match: (href) => href.startsWith("mailto:"), event: "email_click" },
];

/** Loads GA4 gtag.js, tracks App Router page views, and delegates lead link clicks. */
export function GoogleAnalytics() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (!GA_MEASUREMENT_ID || typeof window.gtag !== "function") return;
    const qs = searchParams.toString();
    const pagePath = qs ? `${pathname}?${qs}` : pathname;
    window.gtag("config", GA_MEASUREMENT_ID, { page_path: pagePath });
  }, [pathname, searchParams]);

  useEffect(() => {
    function handleLinkClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href") ?? "";
      const rule = LINK_EVENT_RULES.find((item) => item.match(href));
      if (!rule) return;

      const linkText = (anchor.textContent ?? "")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 80);

      trackEvent(rule.event, {
        link_url: href,
        link_text: linkText || undefined,
        page_path: window.location.pathname,
      });
    }

    document.addEventListener("click", handleLinkClick);
    return () => document.removeEventListener("click", handleLinkClick);
  }, []);

  if (!GA_MEASUREMENT_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
      </Script>
    </>
  );
}
