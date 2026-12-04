import { Suspense } from "react";
import { ThankYouContent } from "@/components/sections/thank-you-content";
import { PageHero } from "@/components/sections/page-hero";
import { SITE } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Thank you",
  description: "Thanks for contacting Vedasynk. We’ll respond shortly.",
  path: "/thank-you",
  noIndex: true,
});

export default function ThankYouPage() {
  return (
    <Suspense
      fallback={
        <PageHero
          eyebrow="Received"
          title="Thanks—we’ve got your message"
          description={`Someone from ${SITE.shortName} will follow up within one to two business days.`}
          primaryCta={{ label: "Back to home", href: "/" }}
          secondaryCta={{
            label: "WhatsApp",
            href: `https://wa.me/${SITE.whatsapp}`,
          }}
        />
      }
    >
      <ThankYouContent />
    </Suspense>
  );
}
