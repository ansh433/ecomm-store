import type { Product } from "@/types/commerce";
import { ProductCard } from "@/components/products/ProductCard";

type ProductGridProps = {
  products: Product[];
};

const gridRows = [1, 2, 3] as const;

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <section className="product-grid" aria-label="Products">
      {gridRows.map((row) => {
        const rowProducts = products.filter((product) => product.display.row === row);

        if (rowProducts.length === 0) {
          return null;
        }

        return (
          <div
            className={`product-grid__row product-grid__row--${rowProducts.length} product-grid__row--offset-${row}`}
            key={row}
          >
            {rowProducts.map((product) => (
              <ProductCard key={product.id} product={product} priority={row === 1} />
            ))}
          </div>
        );
      })}
    </section>
  );
}
