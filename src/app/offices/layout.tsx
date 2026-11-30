import { buildPageMetadata } from "@/lib/seoHelpers";

export const metadata = buildPageMetadata({
  title: "VVMS Head Office Location, Hours & Map | Olaiyur Ring Road, Trichy",
  description:
    "Visit the Veedu Veettumanai Santhai Pvt Ltd Corporate Headquarters at Valli Tower, Upstairs to SBI Bank 2, Ring Road, K.K. Nagar, Olaiyur, Tiruchirappalli. Open Monday–Sunday, 10:00 AM–7:30 PM.",
  path: "/offices",
  keywords: [
    "VVMS office Trichy",
    "Valli Tower Olaiyur Ring Road",
    "Veedu Veettumanai Santhai location",
  ],
});

export default function OfficesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
