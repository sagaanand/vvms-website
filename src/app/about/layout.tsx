import { buildPageMetadata } from "@/lib/seoHelpers";

export const metadata = buildPageMetadata({
  title: "About & Contact Er. J. Vairavel | Veedu Veettumanai Santhai Trichy",
  description:
    "Learn about Veedu Veettumanai Santhai Pvt Ltd (VVMS), founder Er. J. Vairavel (Civil Engineer), and book an in-person consultation at our Olaiyur Ring Road Head Office in Trichy.",
  path: "/about",
  keywords: [
    "Er J Vairavel Trichy",
    "Veedu Veettumanai Santhai address",
    "VVMS Trichy contact",
    "Olaiyur Ring Road real estate office",
  ],
  image: "/images/vairavel.jpg",
  imageAlt: "Er. J. Vairavel – Founder of Veedu Veettumanai Santhai (VVMS)",
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
