import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Authorized Viewer Login | Veedu Veettumanai Santhai",
  robots: { index: false, follow: false },
};

export default function ViewerLoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
