import { buildPageMetadata } from "@/lib/seoHelpers";

export const metadata = buildPageMetadata({
  title: "Promote Your Property on YouTube & VVMS Media Desk | VVMS",
  description:
    "Submit your DTCP-approved layout, house, or villa for 4K video walkthrough presentation on @Veeduveettumanaisandhai YouTube channel and VVMS digital channels.",
  path: "/promote",
  keywords: [
    "Promote property YouTube Trichy",
    "Real estate video marketing Tamil Nadu",
    "VVMS media desk",
  ],
  image: "/images/youtube-production.jpg",
  imageAlt: "VVMS Property Video Production & YouTube Showcase",
});

export default function PromoteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
