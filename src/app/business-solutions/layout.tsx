import { buildPageMetadata } from "@/lib/seoHelpers";

export const metadata = buildPageMetadata({
  title: "Business Solutions, Market Intelligence & Real Estate Academy | VVMS",
  description:
    "End-to-end real estate promoter sales mandates, Trichy SRO guideline market intelligence, and buyer due diligence academy by Veedu Veettumanai Santhai.",
  path: "/business-solutions",
  keywords: [
    "Real estate channel partner Trichy",
    "Trichy SRO guideline value",
    "Real estate due diligence academy",
    "Layout marketing mandates",
  ],
  image: "/images/hero-villa.jpg",
  imageAlt: "VVMS Business Solutions, Market Intelligence & Academy",
});

export default function BusinessSolutionsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
