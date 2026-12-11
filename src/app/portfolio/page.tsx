import { PortfolioHubPage } from "@/components/sections/portfolio-hub";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Product & Brand Case Work",
  description:
    "Vedasynk case work across operations platforms, AI voice, vertical SaaS, B2B networks, healthcare, and D2C—with the scope, stack, and outcomes.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return <PortfolioHubPage />;
}
