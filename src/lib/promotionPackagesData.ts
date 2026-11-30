export interface PromotionPackageItem {
  id: string;
  code: string;
  title: string;
  fullTitle: string;
  price: string;
  numericPrice: number;
  defaultPropertyType: string;
  description: string;
  badge?: string;
  featured?: boolean;
  includes: string[];
}

export const PROMOTION_PACKAGES: PromotionPackageItem[] = [
  {
    id: "house-promotion",
    code: "PACKAGE 01",
    title: "HOUSE PROMOTION",
    fullTitle: "PACKAGE 01 – HOUSE PROMOTION",
    price: "₹19,999",
    numericPrice: 19999,
    defaultPropertyType: "Individual House / Villa",
    description:
      "Ideal for individual houses, villas and residential properties for sale.",
    badge: "Individual Homes",
    includes: [
      "YouTube Property Listing",
      "Instagram Promotion",
      "Facebook Promotion",
      "VVMS Website Property Listing",
      "Exclusive Property Landing Page",
      "Sponsored Property Card on VVMS Website",
      "Exclusive landing page active for 3–6 months",
    ],
  },
  {
    id: "layout-promotion",
    code: "PACKAGE 02",
    title: "LAYOUT PROMOTION",
    fullTitle: "PACKAGE 02 – LAYOUT PROMOTION",
    price: "₹34,999",
    numericPrice: 34999,
    defaultPropertyType: "Residential Layout / Plots",
    description:
      "Ideal for real estate developers, landowners and residential layout promoters.",
    badge: "Developers & Promoters",
    featured: true,
    includes: [
      "YouTube Layout Listing",
      "Instagram Promotion",
      "Facebook Promotion",
      "VVMS Website Layout Listing",
      "Exclusive Layout Landing Page",
      "Sponsored Property Card on VVMS Website",
      "Exclusive landing page active for 3–6 months",
    ],
  },
  {
    id: "rental-promotion",
    code: "PACKAGE 03",
    title: "RENTAL PROMOTION",
    fullTitle: "PACKAGE 03 – RENTAL PROMOTION",
    price: "₹1,999",
    numericPrice: 1999,
    defaultPropertyType: "Residential Rental Property",
    description:
      "Ideal for owners and agents looking to promote residential rental properties.",
    badge: "Owners & Agents",
    includes: [
      "YouTube Rental Listing",
      "Instagram Promotion",
      "Facebook Promotion",
      "VVMS Website Rental Listing",
      "Exclusive Rental Landing Page",
      "Sponsored Property Card on VVMS Website",
      "Exclusive landing page active for 3–6 months",
    ],
  },
];

export const PROMOTION_CHANNELS = [
  {
    id: "youtube",
    name: "YouTube",
    tagline: "Video Discovery",
    description: "Property discovery through video content.",
    accent: "text-red-400 border-red-500/30 bg-red-500/10",
  },
  {
    id: "instagram",
    name: "Instagram",
    tagline: "Visual Reach",
    description: "Visual property promotion and audience reach.",
    accent: "text-pink-400 border-pink-500/30 bg-pink-500/10",
  },
  {
    id: "facebook",
    name: "Facebook",
    tagline: "Community Sharing",
    description: "Social media visibility and sharing.",
    accent: "text-blue-400 border-blue-500/30 bg-blue-500/10",
  },
  {
    id: "website",
    name: "VVMS Website",
    tagline: "Dedicated Showcase",
    description: "Dedicated property listing and exclusive landing page.",
    accent: "text-[#22CDE1] border-[#22CDE1]/30 bg-[#22CDE1]/10",
  },
];
