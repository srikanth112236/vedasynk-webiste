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
  title: `${SITE.name} | Custom Software, AI Systems, Websites & Growth`,
  description:
    "Vedasynk Technologies is a Bangalore software, AI, and digital agency building all-in-one business platforms, 24/7 AI voice receptionists, custom websites, mobile apps, branding, and SEO/AEO growth systems for startups and SMEs worldwide.",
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
