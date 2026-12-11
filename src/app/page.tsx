import { HeroSection } from "@/components/sections/hero";
import {
  TrustMarquee,
  ServicesPreview,
  SolutionsPreview,
  WhySection,
  IndustriesPreview,
  FaqPreview,
  FinalCta,
} from "@/components/sections/home-sections";
import { StackedFlagshipShowcase } from "@/components/sections/stacked-flagship-showcase";
import { HorizontalPortfolio } from "@/components/sections/horizontal-portfolio";
import {
  ToolsSavingsAndVoiceSection,
  AgencyComparisonTable,
} from "@/components/sections/agency-interactive-modules";
import { StickyProcessTabs } from "@/components/sections/sticky-process";
import {
  ManifestoSection,
  GrowthSignalsSection,
} from "@/components/sections/home-interactive";
import { JsonLd } from "@/components/seo/json-ld";
import { faqSchema } from "@/lib/schema";
import { HOME_FAQS } from "@/content/home";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/constants";

export const metadata = buildMetadata({
  title: `${SITE.name} | Software, AI & Growth`,
  description:
    "Vedasynk Technologies builds custom software, AI systems, websites, and growth systems for startups and SMEs—one senior Bangalore team, global delivery.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(HOME_FAQS)} />
      <HeroSection />
      <TrustMarquee />
      <ManifestoSection />
      <ServicesPreview />
      <SolutionsPreview />
      <ToolsSavingsAndVoiceSection />
      <StackedFlagshipShowcase />
      <StickyProcessTabs />
      <HorizontalPortfolio />
      <WhySection />
      <GrowthSignalsSection />
      <IndustriesPreview />
      <AgencyComparisonTable />
      <FaqPreview />
      <FinalCta />
    </>
  );
}
