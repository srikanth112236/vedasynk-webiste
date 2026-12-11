import { IndustriesHubPage } from "@/components/sections/industries-hub";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Industry Software & Digital Solutions",
  description:
    "Software and digital systems for healthcare, education, fintech, logistics, retail, manufacturing, and startups—built around how each sector works.",
  path: "/industries",
});

export default function IndustriesPage() {
  return <IndustriesHubPage />;
}
