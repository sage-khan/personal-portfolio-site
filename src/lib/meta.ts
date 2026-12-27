import type { Metadata } from "next";
import { site } from "@/data/site";

export function pageMeta({
  title,
  description,
  path,
  og = "default",
  locale = "en_GB",
}: {
  title: string;
  description: string;
  path: string;
  og?: string;
  locale?: string;
}): Metadata {
  const image = `/images/og/${og}.jpg`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: path,
      siteName: site.name,
      locale,
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: `${title}, ${site.name}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
      images: [image],
      creator: "@TheSageKhan",
    },
  };
}
