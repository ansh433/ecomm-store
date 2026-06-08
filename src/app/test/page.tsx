import { ProductCard } from "@/components/products/ProductCard";
import { products } from "@/data/products";

export default function TestPage() {
  const product = products[0];

  return (
    <div className="component-lab component-lab--single">
      <section className="page-intro page-intro--compact">
        <span>Internal / Component Lab</span>
        <h1>PRODUCT CARD</h1>
        <p>Current focus: one product component, rendered with live product data.</p>
      </section>

      <section className="component-lab__section" aria-label="ProductCard preview">
        <div className="component-lab__section-heading">
          <span>Component</span>
          <h2>ProductCard</h2>
        </div>
        <div className="component-lab__preview component-lab__single-card">
          <ProductCard product={product} />
        </div>
      </section>
    </div>
  );
}
