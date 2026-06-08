import type { SiteConfig } from "@/types/commerce";

export const siteConfig: SiteConfig = {
  brandName: "ARCTIC",
  accentColor: "#004DFF",
  cursorLabel: "VIEW MORE",
  navItems: [
    { label: "Shop", href: "/shop" },
    { label: "Archive", href: "/archive" },
    { label: "Bag", href: "/bag" }
  ],
  footerLinks: [
    { label: "Shipping", href: "#" },
    { label: "Returns", href: "#" },
    { label: "Privacy", href: "#" },
    { label: "Sizing", href: "#" },
    { label: "Contact", href: "#" }
  ],
  address: ["14 Supply Lane", "New York, NY 10013", "Ships worldwide"],
  socialLinks: [
    { label: "Instagram", href: "#" },
    { label: "TikTok", href: "#" },
    { label: "Lookbook", href: "#" },
    { label: "Stockists", href: "#" }
  ]
};

export const homeCopy = {
  headline: "LIVE STOCK",
  summary:
    "Technical layers, heavyweight basics, and small-run accessories built for release-day pressure.",
  ticker: [
    "DROP 04 LIVE",
    "FULL DROP AVAILABLE",
    "WORLDWIDE SHIPPING",
    "READY TO SHIP"
  ],
  footerClaim: "Ready when you are."
};
