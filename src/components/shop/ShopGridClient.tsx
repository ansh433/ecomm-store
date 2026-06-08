"use client";

import { useMemo, useState } from "react";
import { ProductGrid } from "@/components/products/ProductGrid";
import type { Product } from "@/types/commerce";

type FilterKey = "all" | "live";

type ShopGridClientProps = {
  products: Product[];
};

const filters: Array<{ key: FilterKey; label: string }> = [
  { key: "all", label: "All" },
  { key: "live", label: "Available" }
];

export function ShopGridClient({ products }: ShopGridClientProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const visibleProducts = useMemo(() => {
    if (activeFilter === "all") {
      return products;
    }

    return products.filter((product) => product.status === activeFilter);
  }, [activeFilter, products]);

  return (
    <div className="shop-module">
      <div className="filter-bar" aria-label="Filter products by status">
        {filters.map((filter) => (
          <button
            key={filter.key}
            type="button"
            className={activeFilter === filter.key ? "is-active" : ""}
            onClick={() => setActiveFilter(filter.key)}
          >
            {filter.label}
          </button>
        ))}
      </div>
      <ProductGrid products={visibleProducts} />
    </div>
  );
}
