import { SolutionsHubPage } from "@/components/sections/solutions-hub";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "MVP, SaaS & Enterprise Solutions",
  description:
    "MVP development, SaaS products, enterprise software, and digital transformation—scoped around an outcome, a timeline, and one accountable team.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return <SolutionsHubPage />;
}
