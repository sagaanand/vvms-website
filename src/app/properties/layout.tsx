import { buildPageMetadata } from "@/lib/seoHelpers";

export const metadata = buildPageMetadata({
  title: "Verified Plots, Houses & Villas for Sale in Trichy | VVMS Properties",
  description:
    "Browse DTCP & RERA approved residential plots, independent houses, and duplex villas in Tiruchirappalli (Trichy) with 30-year title verification and video walkthroughs.",
  path: "/properties",
  keywords: [
    "Plots for sale in Trichy",
    "Houses for sale in Trichy",
    "DTCP approved plots Trichy",
    "VVMS properties",
  ],
  image: "/images/dtcp-plots.jpg",
  imageAlt: "Verified DTCP Approved Plots and Houses in Trichy",
});

export default function PropertiesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
