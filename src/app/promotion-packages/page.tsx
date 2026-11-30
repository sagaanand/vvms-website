import { Metadata } from "next";
import PromotionPackagesClient from "@/components/PromotionPackagesClient";
import { buildPageMetadata, SITE_URL } from "@/lib/seoHelpers";

export const metadata: Metadata = buildPageMetadata({
  title: "VVMS Property Promotion Packages | House, Layout & Rental Marketing",
  description:
    "Promote houses, residential layouts and rental properties with VVMS. Get digital property promotion through YouTube, Instagram, Facebook and exclusive VVMS website landing pages.",
  path: "/promotion-packages",
  keywords: [
    "Property promotion packages Trichy",
    "House marketing Tamil Nadu",
    "Layout promotion YouTube Instagram Facebook",
    "VVMS Promotion Packages",
  ],
  image: "/images/youtube-production.jpg",
  imageAlt: "VVMS Property Promotion Packages",
});

export default function PromotionPackagesPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Promotion Packages",
        item: `${SITE_URL}/promotion-packages`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PromotionPackagesClient />
    </>
  );
}
