import { Metadata } from "next";

export const SITE_URL = "https://veeduveettumanaisanthai.in";

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  image = "/images/logo.png",
  imageAlt = "Veedu Veettumanai Santhai (VVMS)",
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  imageAlt?: string;
}): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: url,
      languages: {
        "en-IN": url,
        "ta-IN": url,
        "x-default": url,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Veedu Veettumanai Santhai Pvt Ltd",
      locale: "en_IN",
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
