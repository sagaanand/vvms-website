import { buildPageMetadata } from "@/lib/seoHelpers";

export const metadata = buildPageMetadata({
  title: "Real Estate Checklists, Legal Guides & Buyer Resources | VVMS",
  description:
    "Practical property buying guides, Patta/Chitta and DTCP verification checklists, and construction planning resources in English and Tamil from VVMS.",
  path: "/resources",
  keywords: [
    "Property buying checklist Tamil Nadu",
    "DTCP verification guide",
    "Patta Chitta guide Trichy",
  ],
});

export default function ResourcesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
