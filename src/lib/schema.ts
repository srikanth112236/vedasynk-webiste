import { SITE } from "./constants";
import { absoluteUrl } from "./seo";

export const ORG_ID = `${SITE.url}/#organization`;
export const LOCAL_BUSINESS_ID = `${SITE.url}/#localbusiness`;
export const WEBSITE_ID = `${SITE.url}/#website`;

const AREA_SERVED = [
  { "@type": "City", name: "Bangalore" },
  { "@type": "Country", name: "India" },
  { "@type": "Country", name: "United States" },
  { "@type": "Country", name: "United Kingdom" },
  { "@type": "Country", name: "United Arab Emirates" },
  { "@type": "Country", name: "Australia" },
];

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE.name,
    alternateName: SITE.shortName,
    url: SITE.url,
    description: SITE.description,
    inLanguage: "en-IN",
    publisher: { "@id": ORG_ID },
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.name,
    legalName: "Vedasynk Technologies Private Limited",
    alternateName: SITE.shortName,
    url: SITE.url,
    identifier: {
      "@type": "PropertyValue",
      name: "CIN",
      value: "U62013KA2025PTC212273",
    },
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/logo-black.png"),
    },
    image: absoluteUrl("/og-default.png"),
    description: SITE.description,
    email: SITE.emailSales,
    telephone: SITE.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.city,
      addressRegion: SITE.region,
      addressCountry: "IN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: SITE.phone,
        email: SITE.emailSales,
        contactType: "sales",
        availableLanguage: ["English"],
        areaServed: AREA_SERVED,
      },
    ],
    sameAs: Object.values(SITE.social),
    foundingDate: String(SITE.foundedYear),
    founder: [
      { "@type": "Person", name: "Srikanth", jobTitle: "CEO and Founder" },
      {
        "@type": "Person",
        name: "Manikayam",
        jobTitle: "Founder, Brand and Growth",
      },
    ],
    knowsAbout: [
      "Custom software development",
      "Web development",
      "Mobile app development",
      "AI voice agents",
      "RAG and workflow automation",
      "Multi-tenant SaaS development",
      "MVP development",
      "UI/UX design",
      "Branding",
      "Technical SEO",
      "Local SEO",
      "Digital marketing",
    ],
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": LOCAL_BUSINESS_ID,
    name: SITE.name,
    image: absoluteUrl("/og-default.png"),
    url: SITE.url,
    parentOrganization: { "@id": ORG_ID },
    telephone: SITE.phone,
    email: SITE.emailSales,
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.city,
      addressRegion: SITE.region,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 12.9716,
      longitude: 77.5946,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:30",
        closes: "19:00",
      },
    ],
    priceRange: "$$",
    areaServed: AREA_SERVED,
    sameAs: Object.values(SITE.social),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function serviceSchema(input: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    serviceType: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    provider: {
      "@id": ORG_ID,
    },
    areaServed: AREA_SERVED,
  };
}

export function articleSchema(input: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  category?: string;
  image?: string;
  keywords?: string[];
  about?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    author: {
      "@type": "Person",
      name: "Srikanth",
      jobTitle: "CEO and Founder",
      worksFor: {
        "@id": ORG_ID,
      },
      url: absoluteUrl("/about"),
    },
    publisher: {
      "@id": ORG_ID,
    },
    image: absoluteUrl(input.image ?? "/og-default.png"),
    mainEntityOfPage: absoluteUrl(input.path),
    articleSection: input.category,
    keywords: input.keywords?.join(", "),
    about: input.about?.map((name) => ({ "@type": "Thing", name })),
  };
}

export function blogItemListSchema(
  posts: { title: string; path: string; position: number }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: posts.map((post) => ({
      "@type": "ListItem",
      position: post.position,
      url: absoluteUrl(post.path),
      name: post.title,
    })),
  };
}
