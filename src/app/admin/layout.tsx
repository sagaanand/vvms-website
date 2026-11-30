import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Portal | Veedu Veettumanai Santhai",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
