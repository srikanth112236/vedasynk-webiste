import { ServicesHubPage } from "@/components/sections/services-hub";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Software, Design & Growth Services",
  description:
    "Custom websites, apps, UI/UX, branding, SEO, AI, cloud, and MVP/SaaS builds for startups and SMEs—delivered by one senior Bangalore team.",
  path: "/services",
});

export default function ServicesPage() {
  return <ServicesHubPage />;
}
