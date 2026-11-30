import { buildPageMetadata } from "@/lib/seoHelpers";

export const metadata = buildPageMetadata({
  title: "11 Real Estate Legal, Civil & Valuation Services in Trichy | VVMS",
  description:
    "Explore VVMS's 11 civil engineering and legal due diligence services in Trichy: 30-year title deed scrutiny, Patta/Chitta audit, FMB boundary demarcation, soil & water testing, and valuation.",
  path: "/services",
  keywords: [
    "Real estate legal verification Trichy",
    "Property valuation Trichy",
    "Patta Chitta audit Tamil Nadu",
    "Civil engineering property inspection",
  ],
  image: "/images/blueprint-audit.jpg",
  imageAlt: "VVMS Real Estate Legal & Engineering Advisory Services",
});

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
