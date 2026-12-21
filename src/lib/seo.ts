import type { Metadata } from "next";
import { SITE } from "./constants";

type BuildMetaInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
};

export function absoluteUrl(path = "/") {
  if (path.startsWith("http")) return path;
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Keep descriptions inside the ~160-character snippet window. */
function clampDescription(value: string, max = 160) {
  const text = value.replace(/\s+/g, " ").trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const sentence = Math.max(
    cut.lastIndexOf(". "),
    cut.lastIndexOf("! "),
    cut.lastIndexOf("? "),
  );
  if (sentence >= 100) return cut.slice(0, sentence + 1).trim();
  const space = cut.lastIndexOf(" ");
  const trimmed = cut
    .slice(0, space > 0 ? space : max)
    .trim()
    .replace(/[,;:—–-]$/, "");
  return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
}

export function buildMetadata({
  title,
  description,
  path = "/",
  image = "/og-default.png",
  noIndex = false,
}: BuildMetaInput): Metadata {
  const url = absoluteUrl(path);
  const baseTitle = title.replace(/\s*\|\s*Vedasynk$/i, "");
  const metaDescription = clampDescription(description);
  // Avoid showing the brand twice: the homepage title already contains it,
  // while child pages rely on the layout's "%s | Vedasynk" template.
  const hasBrand = baseTitle.toLowerCase().includes(SITE.shortName.toLowerCase());
  const shareTitle = hasBrand
    ? baseTitle
    : `${baseTitle} | ${SITE.shortName}`;

  return {
    title: baseTitle,
    description: metaDescription,
    metadataBase: new URL(SITE.url),
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      type: "website",
      locale: SITE.locale,
      url,
      siteName: SITE.name,
      title: shareTitle,
      description: metaDescription,
      images: [
        {
          url: absoluteUrl(image),
          width: 1200,
          height: 630,
          alt: baseTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: metaDescription,
      images: [absoluteUrl(image)],
    },
  };
}
