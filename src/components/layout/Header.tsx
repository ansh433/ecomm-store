"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { useBag } from "@/components/providers/BagProvider";

export function Header() {
  const pathname = usePathname();
  const { itemCount } = useBag();
  const isShopSurface = pathname === "/" || pathname === "/shop" || pathname.startsWith("/product");

  return (
    <header className="site-header">
      <Link href="/" className="site-header__home" aria-label={`${siteConfig.brandName} home`}>
        <span className="brand-mark" aria-hidden="true">
          <span className="brand-mark__letters">AC</span>
        </span>
      </Link>
      <div className="site-header__actions">
        <nav className="site-header__nav" aria-label="Primary navigation">
          <Link className={`site-header__link ${isShopSurface ? "is-active" : ""}`} href="/">
            Shop
          </Link>
          <Link className={`site-header__link ${pathname === "/bag" ? "is-active" : ""}`} href="/bag">
            <span className="site-header__bag-label">Bag ({itemCount})</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
