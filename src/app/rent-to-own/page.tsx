import { Metadata } from "next";
import RentToOwnClient from "@/components/RentToOwnClient";
import { RENT_TO_OWN_FAQS } from "@/lib/rentToOwnData";
import { buildPageMetadata, SITE_URL } from "@/lib/seoHelpers";

export const metadata: Metadata = buildPageMetadata({
  title: "VVMS Rent to OWN | Affordable Homeownership Opportunities in Trichy",
  description:
    "Move towards owning your own home with VVMS Rent to OWN. Explore specially negotiated property prices and flexible instalment opportunities in Trichy.",
  path: "/rent-to-own",
  keywords: [
    "Rent to Own Trichy",
    "Affordable Houses in Trichy",
    "1 BHK House in Trichy",
    "Affordable Homeownership",
    "Independent House in Gundur",
    "VVMS Rent to OWN",
  ],
  image: "/images/turnkey-home.jpg",
  imageAlt: "VVMS Rent to OWN – 1 BHK Independent House in Anna Nagar, Gundur, Trichy",
});

export default function RentToOwnPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: RENT_TO_OWN_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question.replace(/^\d+\.\s*/, ""),
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Rent to OWN", item: `${SITE_URL}/rent-to-own` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <RentToOwnClient />
    </>
  );
}
