import { buildPageMetadata } from "@/lib/seoHelpers";

export const metadata = buildPageMetadata({
  title: "Turnkey House Construction in Trichy (₹2,349–₹2,849/sq.ft) | VVMS",
  description:
    "Transparent turnkey residential construction packages in Tiruchirappalli by Er. J. Vairavel: Building (₹2,349/sq.ft), Building With Interior Or Exterior (₹2,599/sq.ft), and Building With Interior & Exterior (₹2,849/sq.ft).",
  path: "/construction",
  keywords: [
    "House construction cost per sqft Trichy",
    "Turnkey house construction Trichy",
    "Civil contractor Trichy",
    "VVMS construction packages",
  ],
  image: "/images/turnkey-home.jpg",
  imageAlt: "VVMS Turnkey House Construction in Trichy",
});

export default function ConstructionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
