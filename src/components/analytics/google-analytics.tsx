"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Script from "next/script";
import { GA_MEASUREMENT_ID, trackEvent } from "@/lib/analytics";
import {
  captureFirstTouchAttribution,
  decorateCalendlyUrl,
} from "@/lib/attribution";

const LINK_EVENT_RULES: Array<{
  match: (href: string) => boolean;
  event: string;
  contactType?: (href: string) => string;
}> = [
  { match: (href) => href.startsWith("tel:"), event: "phone_click" },
  {
    match: (href) =>
      href.includes("wa.me/") || href.includes("whatsapp.com/"),
    event: "whatsapp_click",
  },
  { match: (href) => href.includes("calendly.com/"), event: "book_call_click" },
  { match: (href) => href.includes("/contact#book"), event: "book_call_cta_click" },
  {
    match: (href) => /^mailto:hr@/i.test(href),
    event: "hr_email_click",
    contactType: () => "hr",
  },
  {
    match: (href) => href.startsWith("mailto:"),
    event: "email_click",
    contactType: (href) => (/^mailto:sales@/i.test(href) ? "sales" : "other"),
  },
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
    const attr = captureFirstTouchAttribution();
    if (!attr || !GA_MEASUREMENT_ID) return;
    const userProperties = {
      ...(attr.utm_source ? { first_touch_source: attr.utm_source } : {}),
      ...(attr.utm_medium ? { first_touch_medium: attr.utm_medium } : {}),
      ...(attr.utm_campaign ? { first_touch_campaign: attr.utm_campaign } : {}),
      ...(attr.ai_source ? { ai_source: attr.ai_source } : {}),
    };
    if (Object.keys(userProperties).length === 0) return;

    // Queue via standard gtag stub if ga4-init has not executed yet.
    const dataLayer = (window.dataLayer = window.dataLayer || []);
    if (typeof window.gtag !== "function") {
      window.gtag = function gtag() {
        // eslint-disable-next-line prefer-rest-params
        dataLayer.push(arguments);
      };
    }
    window.gtag("set", "user_properties", userProperties);
  }, []);

  useEffect(() => {
    function handleLinkClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      let href = anchor.getAttribute("href") ?? "";
      if (href.includes("calendly.com/")) {
        const decorated = decorateCalendlyUrl(href);
        if (decorated !== href) {
          anchor.setAttribute("href", decorated);
          href = decorated;
        }
      }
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
        contact_type: rule.contactType?.(href),
        transport_type: "beacon",
      });
    }

    // Use capture phase so stopPropagation or immediate navigation cannot drop events.
    document.addEventListener("click", handleLinkClick, true);
    return () => document.removeEventListener("click", handleLinkClick, true);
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
