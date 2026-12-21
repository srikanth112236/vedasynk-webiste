import { AboutPageContent } from "@/components/sections/about-page";
import { SITE } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Vedasynk | Software & AI Studio, Bangalore",
  description:
    "A Bangalore software and digital studio founded in 2025. One senior team for product, AI, brand, and growth—scoped honestly and shipped in the open.",
  path: "/about",
});

export default function AboutPage() {
  return <AboutPageContent />;
}
